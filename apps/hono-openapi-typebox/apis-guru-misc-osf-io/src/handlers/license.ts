import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const licenseHandler = new Hono().get(
  '/license/:license_id/',
  describeRoute({
    description:
      'Retrieves the details of a license.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested license, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    operationId: 'licenses_read',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  attributes: Type.Optional(
                    Type.Object(
                      {
                        name: Type.Optional(
                          Type.String({ description: 'Name of the license.', readOnly: true }),
                        ),
                        required_fields: Type.Optional(
                          Type.Array(
                            Type.String({
                              description: 'Individual fields required by this license.',
                              readOnly: true,
                            }),
                            {
                              description:
                                'Fields required for this license (provided to help front-end validators). Maps to properties on the NodeLicense model.',
                              readOnly: true,
                            },
                          ),
                        ),
                        text: Type.Optional(
                          Type.String({ description: 'Full text of the license.', readOnly: true }),
                        ),
                      },
                      { description: 'The properties of the license.', readOnly: true },
                    ),
                  ),
                  id: Type.Optional(
                    Type.String({ description: 'The identifier of the license.', readOnly: true }),
                  ),
                  links: Type.Optional(
                    Type.Object(
                      {
                        self: Type.Optional(
                          Type.String({
                            description: 'A link to the detail page for the license.',
                            readOnly: true,
                          }),
                        ),
                      },
                      {
                        description: 'URLs to alternative representations of the license.',
                        readOnly: true,
                      },
                    ),
                  ),
                  type: Type.Optional(
                    Type.String({
                      description: 'The type identifier of the license (`license`).',
                      readOnly: true,
                    }),
                  ),
                }),
              ),
            ),
          },
          'application/json': {
            examples: {
              response: {
                value: {
                  data: {
                    attributes: {
                      name: 'BSD 2-Clause "Simplified" License',
                      required_fields: ['year', 'copyrightHolders'],
                      text: 'Copyright (c) {{year}}, {{copyrightHolders}}\nAll rights reserved.\n\nThe full descriptive text of the License\n',
                    },
                    id: '563c1cf88c5e4a3877f9e968',
                    links: { self: 'https://api.osf.io/v2/licenses/563c1cf88c5e4a3877f9e968/' },
                    type: 'licenses',
                  },
                },
              },
            },
          },
        },
        description: 'OK',
      },
    },
    summary: 'Retrieve a license',
    tags: ['Licenses'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ license_id: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
