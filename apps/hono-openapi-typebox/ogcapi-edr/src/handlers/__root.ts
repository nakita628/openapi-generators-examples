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

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    tags: ['Capabilities'],
    summary: 'landing page of this API',
    description:
      'The landing page provides links to the API definition, the Conformance statements and the metadata about the feature data in this dataset.',
    operationId: 'getLandingPage',
    responses: {
      '200': {
        description: 'links to the API capabilities',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  title: Type.Optional(Type.String({ examples: ['Meteorological data server'] })),
                  description: Type.Optional(
                    Type.String({
                      examples: [
                        'Access to Meteorological data via a Web API that conforms to the OGC API Environmental Data Retrieval specification.',
                      ],
                    }),
                  ),
                  links: Type.Array(
                    Type.Object({
                      href: Type.String({
                        examples: [
                          'https://example.com/collections/monitoringsites/locations/1234',
                        ],
                      }),
                      rel: Type.String({ examples: ['alternate'] }),
                      type: Type.Optional(Type.String({ examples: ['application/geo+json'] })),
                      hreflang: Type.Optional(Type.String({ examples: ['en'] })),
                      title: Type.Optional(Type.String({ examples: ['Monitoring site name'] })),
                      length: Type.Optional(Type.Integer()),
                      templated: Type.Optional(
                        Type.Boolean({
                          description:
                            'defines if the link href value is a template with values requiring replacement',
                        }),
                      ),
                    }),
                    {
                      examples: [
                        {
                          href: 'https://example.org/edr/collections',
                          hreflang: 'en',
                          rel: 'data',
                          type: 'application/json',
                          title: '',
                        },
                      ],
                    },
                  ),
                  keywords: Type.Optional(Type.Array(Type.String(), { examples: ['Temperature'] })),
                  provider: Type.Optional(
                    Type.Object({
                      name: Type.Optional(
                        Type.String({ description: 'Name of organization providing the service' }),
                      ),
                      url: Type.Optional(
                        Type.String({ description: 'Link to service providers website' }),
                      ),
                    }),
                  ),
                  contact: Type.Optional(
                    Type.Object({
                      email: Type.Optional(
                        Type.String({ description: 'Email address of service provider' }),
                      ),
                      phone: Type.Optional(
                        Type.String({ description: 'Phone number of service provider' }),
                      ),
                      fax: Type.Optional(
                        Type.String({ description: 'Fax number of service provider' }),
                      ),
                      hours: Type.Optional(Type.String()),
                      instructions: Type.Optional(Type.String()),
                      address: Type.Optional(Type.String()),
                      postalCode: Type.Optional(Type.String()),
                      city: Type.Optional(Type.String()),
                      stateorprovince: Type.Optional(Type.String()),
                      country: Type.Optional(Type.String()),
                    }),
                  ),
                }),
              ),
            ),
          },
          'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
      },
    },
  }),
  validator('query', toStandardSchemaV1(Type.Object({ f: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
