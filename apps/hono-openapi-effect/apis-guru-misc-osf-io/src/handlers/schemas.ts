import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.optionalKey(
                      Schema.Struct({
                        active: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Bool that represents whether the Registration Schema is active.',
                            readOnly: true,
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the Registration Schema',
                            readOnly: true,
                          }),
                        ),
                        schema: Schema.optionalKey(
                          Schema.Record(Schema.String, Schema.Struct({})).annotate({
                            description:
                              "This dictionary is the raw schema that originally defined the Registration Schema object and it's blocks.",
                            readOnly: true,
                          }),
                        ),
                        schema_version: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The version of this Registration Schema',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description: 'The attributes of the Registration Schema.',
                        readOnly: true,
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The unique identifier of the Registration Schema.',
                        readOnly: true,
                      }),
                    ),
                    links: Schema.optionalKey(
                      Schema.Struct({
                        self: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A link to the detail page for a Registration Schema.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description:
                          'URLs that link to alternative representations of the Registration Schema.',
                        readOnly: true,
                      }),
                    ),
                    relationships: Schema.optionalKey(
                      Schema.Struct({
                        schema_blocks: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description:
                              'A link to the list of schema blocks that contain the question prompt information for the Registration Schema.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description:
                          'Links to other entities or entity collections that have a relationship to the Registration Schema.',
                        readOnly: true,
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.optionalKey(
                      Schema.Struct({
                        active: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Bool that represents whether the Registration Schema is active.',
                            readOnly: true,
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the Registration Schema',
                            readOnly: true,
                          }),
                        ),
                        schema: Schema.optionalKey(
                          Schema.Record(Schema.String, Schema.Struct({})).annotate({
                            description:
                              "This dictionary is the raw schema that originally defined the Registration Schema object and it's blocks.",
                            readOnly: true,
                          }),
                        ),
                        schema_version: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The version of this Registration Schema',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description: 'The attributes of the Registration Schema.',
                        readOnly: true,
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The unique identifier of the Registration Schema.',
                        readOnly: true,
                      }),
                    ),
                    links: Schema.optionalKey(
                      Schema.Struct({
                        self: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A link to the detail page for a Registration Schema.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description:
                          'URLs that link to alternative representations of the Registration Schema.',
                        readOnly: true,
                      }),
                    ),
                    relationships: Schema.optionalKey(
                      Schema.Struct({
                        schema_blocks: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description:
                              'A link to the list of schema blocks that contain the question prompt information for the Registration Schema.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description:
                          'Links to other entities or entity collections that have a relationship to the Registration Schema.',
                        readOnly: true,
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registration_schema_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
