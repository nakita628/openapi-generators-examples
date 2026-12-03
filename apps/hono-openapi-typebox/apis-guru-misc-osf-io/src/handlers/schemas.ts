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

export const schemasHandler = new Hono()
  .get(
    '/schemas/registrations/',
    describeRoute({
      description:
        'Retrieve a paginated list of all active Registration Schemas. Registration Schemas describe the supplemental questions that accompany a registration. Registration Schemas are read-only for API users.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\nThe `data` key contains an array of 10 Registration Schemas. Each resource in the array is a separate Registration Schemas object.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
      operationId: 'registration_schemas_list',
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
                          active: Type.Optional(
                            Type.Boolean({
                              description:
                                'Bool that represents whether the Registration Schema is active.',
                              readOnly: true,
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({
                              description: 'The name of the Registration Schema',
                              readOnly: true,
                            }),
                          ),
                          schema: Type.Optional(
                            Type.Record(Type.String(), Type.Object({}), {
                              description:
                                "This dictionary is the raw schema that originally defined the Registration Schema object and it's blocks.",
                              readOnly: true,
                            }),
                          ),
                          schema_version: Type.Optional(
                            Type.Integer({
                              description: 'The version of this Registration Schema',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description: 'The attributes of the Registration Schema.',
                          readOnly: true,
                        },
                      ),
                    ),
                    id: Type.Optional(
                      Type.String({
                        description: 'The unique identifier of the Registration Schema.',
                        readOnly: true,
                      }),
                    ),
                    links: Type.Optional(
                      Type.Object(
                        {
                          self: Type.Optional(
                            Type.String({
                              description: 'A link to the detail page for a Registration Schema.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description:
                            'URLs that link to alternative representations of the Registration Schema.',
                          readOnly: true,
                        },
                      ),
                    ),
                    relationships: Type.Optional(
                      Type.Object(
                        {
                          schema_blocks: Type.Optional(
                            Type.String({
                              description:
                                'A link to the list of schema blocks that contain the question prompt information for the Registration Schema.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description:
                            'Links to other entities or entity collections that have a relationship to the Registration Schema.',
                          readOnly: true,
                        },
                      ),
                    ),
                    type: Type.Optional(
                      Type.String({
                        description:
                          'The type identifier of the Registration Schema (`registration-schemas`).',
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
                    data: [
                      {
                        attributes: {
                          active: true,
                          description: 'This is a test form for documentation purposes.',
                          name: 'Test Long-Form Registration Schema',
                          schema: {
                            atomicSchema: true,
                            blocks: [
                              { block_type: 'page-heading', display_text: 'The title of the page' },
                              {
                                block_type: 'question-label',
                                display_text: 'The first question, put answer below.',
                              },
                              { block_type: 'long-text-input', registration_response_key: 'Q1' },
                            ],
                            description: 'This is a test form for documentation purposes.',
                            name: 'Test Long-Form Registration Schema',
                            pages: [],
                            title: 'Test Long-Form Registration Schema',
                            version: 2,
                          },
                          schema_version: 2,
                        },
                        id: '6176c9d45e01f100091d4f94',
                        links: {
                          self: 'https://api.osf.io/v2/schemas/registrations/6176c9d45e01f100091d4f94/',
                        },
                        relationships: {
                          schema_blocks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/schemas/registrations/6176c9d45e01f100091d4f94/schema_blocks/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'registration-schemas',
                      },
                    ],
                    links: {
                      first: null,
                      last: 'https://api.test.osf.io/v2/schemas/registrations/?page=2',
                      next: 'https://api.test.osf.io/v2/schemas/registrations/?page=2',
                      prev: null,
                      self: 'https://api.test.osf.io/v2/schemas/registrations/',
                    },
                    meta: { per_page: 20, total: 1, version: 2.2 },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a list of Registration Schemas',
      tags: ['Registration Schemas'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schemas/registrations/:registration_schema_id',
    describeRoute({
      description:
        'Retrieves the details of a given Registration Schema. Registration Schemas defines the desired supplemental information that should accompany be included in a Registration. Registration Schemas are Read-only to API users.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Registration Schemas, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'registration_schema_read',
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
                          active: Type.Optional(
                            Type.Boolean({
                              description:
                                'Bool that represents whether the Registration Schema is active.',
                              readOnly: true,
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({
                              description: 'The name of the Registration Schema',
                              readOnly: true,
                            }),
                          ),
                          schema: Type.Optional(
                            Type.Record(Type.String(), Type.Object({}), {
                              description:
                                "This dictionary is the raw schema that originally defined the Registration Schema object and it's blocks.",
                              readOnly: true,
                            }),
                          ),
                          schema_version: Type.Optional(
                            Type.Integer({
                              description: 'The version of this Registration Schema',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description: 'The attributes of the Registration Schema.',
                          readOnly: true,
                        },
                      ),
                    ),
                    id: Type.Optional(
                      Type.String({
                        description: 'The unique identifier of the Registration Schema.',
                        readOnly: true,
                      }),
                    ),
                    links: Type.Optional(
                      Type.Object(
                        {
                          self: Type.Optional(
                            Type.String({
                              description: 'A link to the detail page for a Registration Schema.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description:
                            'URLs that link to alternative representations of the Registration Schema.',
                          readOnly: true,
                        },
                      ),
                    ),
                    relationships: Type.Optional(
                      Type.Object(
                        {
                          schema_blocks: Type.Optional(
                            Type.String({
                              description:
                                'A link to the list of schema blocks that contain the question prompt information for the Registration Schema.',
                              readOnly: true,
                            }),
                          ),
                        },
                        {
                          description:
                            'Links to other entities or entity collections that have a relationship to the Registration Schema.',
                          readOnly: true,
                        },
                      ),
                    ),
                    type: Type.Optional(
                      Type.String({
                        description:
                          'The type identifier of the Registration Schema (`registration-schemas`).',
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
                        active: true,
                        description: 'This is a test form for documentation purposes.',
                        name: 'Test Long-Form Registration Schema',
                        schema: {
                          atomicSchema: true,
                          blocks: [
                            { block_type: 'page-heading', display_text: 'The title of the page' },
                            {
                              block_type: 'question-label',
                              display_text: 'The first question, put answer below.',
                            },
                            { block_type: 'long-text-input', registration_response_key: 'Q1' },
                          ],
                          description: 'This is a test form for documentation purposes.',
                          name: 'Test Long-Form Registration Schema',
                          pages: [],
                          title: 'Test Long-Form Registration Schema',
                          version: 2,
                        },
                        schema_version: 2,
                      },
                      id: '6176c9d45e01f100091d4f94',
                      links: {
                        self: 'https://api.osf.io/v2/schemas/registrations/6176c9d45e01f100091d4f94/',
                      },
                      relationships: {
                        schema_blocks: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/schemas/registrations/6176c9d45e01f100091d4f94/schema_blocks/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'registration-schemas',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a Registration Schema',
      tags: ['Registration Schemas'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ registration_schema_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
