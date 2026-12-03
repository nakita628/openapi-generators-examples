import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  attributes: Schema.optionalKey(
                    Schema.Struct({
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Name of the license.',
                          readOnly: true,
                        }),
                      ),
                      required_fields: Schema.optionalKey(
                        Schema.Array(
                          Schema.String.annotate({
                            description: 'Individual fields required by this license.',
                            readOnly: true,
                          }),
                        ).annotate({
                          description:
                            'Fields required for this license (provided to help front-end validators). Maps to properties on the NodeLicense model.',
                          readOnly: true,
                        }),
                      ),
                      text: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Full text of the license.',
                          readOnly: true,
                        }),
                      ),
                    }).annotate({ description: 'The properties of the license.', readOnly: true }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The identifier of the license.',
                      readOnly: true,
                    }),
                  ),
                  links: Schema.optionalKey(
                    Schema.Struct({
                      self: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          description: 'A link to the detail page for the license.',
                          readOnly: true,
                        }),
                      ),
                    }).annotate({
                      description: 'URLs to alternative representations of the license.',
                      readOnly: true,
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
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
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ license_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
