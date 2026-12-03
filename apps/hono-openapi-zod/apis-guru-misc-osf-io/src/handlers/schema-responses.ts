import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const schemaResponsesHandler = new Hono()
  .get(
    '/schema_responses/',
    describeRoute({
      description:
        'This retrieves a paginated list of all active Schema Responses that are public.\n#### Returns\nReturns a JSON object containing `data` and `links` keys. The `data` key contains an array of 10 Schema Responses. Each resource in the array is a separate Registration Schemas object. The `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
      operationId: 'schema_responses_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z
                  .object({
                    attributes: z
                      .object({
                        date_created: z
                          .int()
                          .meta({
                            description: 'The date the Schema Response was created',
                            readOnly: false,
                          })
                          .exactOptional(),
                        date_modified: z
                          .int()
                          .meta({
                            description: 'The date the Schema Response was most recently changed.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        date_submitted: z
                          .int()
                          .meta({
                            description: 'The date the Schema Response was submitted for approval.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        is_original_response: z
                          .boolean()
                          .meta({
                            description:
                              'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        is_pending_current_user_approval: z
                          .boolean()
                          .meta({
                            description:
                              'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        reviews_state: z
                          .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
                          .meta({
                            description:
                              'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        revision_justification: z
                          .string()
                          .meta({
                            description:
                              'A user provided string representing the reason a new Schema Response was needed.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        revision_responses: z
                          .object({})
                          .meta({
                            description:
                              'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                          })
                          .exactOptional(),
                        updated_response_keys: z
                          .array(z.any())
                          .meta({
                            description:
                              'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'The properties of the Schema Response.',
                        readOnly: false,
                      }),
                    id: z
                      .string()
                      .meta({
                        description: 'The unique identifier of the Schema Response.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    links: z
                      .object({
                        self: z
                          .url()
                          .meta({
                            description: 'A link to the detail page for a Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'URLs to alternative representations of the Schema Response entity.',
                        readOnly: false,
                      })
                      .exactOptional(),
                    relationships: z
                      .object({
                        actions: z
                          .url()
                          .meta({
                            description:
                              'A link to the Registration Schema Actions endpoint for this Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        initiated_by: z
                          .url()
                          .meta({
                            description:
                              'A link to the User who initiated the creation of the Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        registration: z
                          .url()
                          .meta({
                            description: 'A link to the Registration for this Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        registration_schema: z
                          .url()
                          .meta({
                            description:
                              'A link to the Registration Schema for this Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Links to other entities or entity collections that have a relationship to the file entity.',
                        readOnly: false,
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'The type identifier of the Schema Response (`schema-response`).',
                        readOnly: false,
                      }),
                  })
                  .meta({
                    examples: [
                      {
                        data: {
                          attributes: {
                            revision_justification: 'I made a mistake.',
                            revision_responses: { Q1: 'updated response' },
                          },
                          type: 'schema-responses',
                        },
                      },
                    ],
                  }),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        attributes: {
                          date_created: '2021-12-13T19:31:42.058Z',
                          date_modified: '2021-12-13T19:53:05.015Z',
                          date_submitted: '2021-12-13T19:53:02.837Z',
                          is_original_response: false,
                          is_pending_current_user_approval: false,
                          reviews_state: 'approved',
                          revision_justification: 'I made a mistake',
                          revision_responses: { q1: 'Answer 1', q2: 'Answer 2' },
                        },
                        id: '61b79f9eadbb5701424a2d5e',
                        relationships: {
                          actions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d5e/actions/',
                                meta: {},
                              },
                            },
                          },
                          initiated_by: {
                            links: {
                              data: { id: 'swrv7', type: 'users' },
                              related: { href: 'https://api.osf.io/v2/users/swrv7/', meta: {} },
                            },
                          },
                          registration: {
                            links: {
                              data: { id: 'jxtek', type: 'registration' },
                              related: {
                                href: 'https://api.osf.io/v2/registrations/jxtek/',
                                meta: {},
                              },
                            },
                          },
                          registration_schema: {
                            links: {
                              data: {
                                id: '5e795fc0d2833800195735d0',
                                type: 'registration-schemas',
                              },
                              related: {
                                href: 'https://api.osf.io/v2/schemas/registrations/5e795fc0d2833800195735d0/',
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
                      last: null,
                      next: null,
                      prev: null,
                      self: 'https://api.test.osf.io/v2/schema_responses/',
                    },
                    meta: { per_page: 10, total: 1, version: '2.20' },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all Schema Responses',
      tags: ['Schema Responses'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema_responses/',
    describeRoute({
      description:
        'This endpoint creates a new Schema Response with an `in_progress` state. A new response can only be created if the current schema response is in an `approved` state.\n#### Returns\nReturns a JSON object with a `data` key containing an updated representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'schema_response_ppost',
      responses: {
        '201': {
          content: {
            '*/*': {
              schema: resolver(
                z
                  .object({
                    attributes: z
                      .object({
                        date_created: z
                          .int()
                          .meta({
                            description: 'The date the Schema Response was created',
                            readOnly: false,
                          })
                          .exactOptional(),
                        date_modified: z
                          .int()
                          .meta({
                            description: 'The date the Schema Response was most recently changed.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        date_submitted: z
                          .int()
                          .meta({
                            description: 'The date the Schema Response was submitted for approval.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        is_original_response: z
                          .boolean()
                          .meta({
                            description:
                              'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        is_pending_current_user_approval: z
                          .boolean()
                          .meta({
                            description:
                              'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        reviews_state: z
                          .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
                          .meta({
                            description:
                              'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        revision_justification: z
                          .string()
                          .meta({
                            description:
                              'A user provided string representing the reason a new Schema Response was needed.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        revision_responses: z
                          .object({})
                          .meta({
                            description:
                              'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                          })
                          .exactOptional(),
                        updated_response_keys: z
                          .array(z.any())
                          .meta({
                            description:
                              'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'The properties of the Schema Response.',
                        readOnly: false,
                      }),
                    id: z
                      .string()
                      .meta({
                        description: 'The unique identifier of the Schema Response.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    links: z
                      .object({
                        self: z
                          .url()
                          .meta({
                            description: 'A link to the detail page for a Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'URLs to alternative representations of the Schema Response entity.',
                        readOnly: false,
                      })
                      .exactOptional(),
                    relationships: z
                      .object({
                        actions: z
                          .url()
                          .meta({
                            description:
                              'A link to the Registration Schema Actions endpoint for this Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        initiated_by: z
                          .url()
                          .meta({
                            description:
                              'A link to the User who initiated the creation of the Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        registration: z
                          .url()
                          .meta({
                            description: 'A link to the Registration for this Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        registration_schema: z
                          .url()
                          .meta({
                            description:
                              'A link to the Registration Schema for this Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Links to other entities or entity collections that have a relationship to the file entity.',
                        readOnly: false,
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'The type identifier of the Schema Response (`schema-response`).',
                        readOnly: false,
                      }),
                  })
                  .meta({
                    examples: [
                      {
                        data: {
                          attributes: {
                            revision_justification: 'I made a mistake.',
                            revision_responses: { Q1: 'updated response' },
                          },
                          type: 'schema-responses',
                        },
                      },
                    ],
                  }),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        date_created: '2021-12-21T14:10:32.665084',
                        date_modified: '2021-12-21T14:10:32.665111',
                        date_submitted: null,
                        reviews_state: 'in_progress',
                        revision_justification: '',
                        revision_responses: {
                          summary: 'A summary of what is contained in this registration.',
                          uploader: [],
                        },
                        updated_response_keys: [],
                      },
                      id: '61c1e058e88376000a90e5dd',
                      links: {
                        self: 'https://api.osf.io/v2/schema_responses/61c1e058e88376000a90e5dd/',
                      },
                      relationships: {
                        actions: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/schema_responses/61c1e058e88376000a90e5dd/actions/',
                              meta: {},
                            },
                          },
                        },
                        initiated_by: {
                          data: { id: 'zpw9n', type: 'users' },
                          links: {
                            related: { href: 'https://api.osf.io/v2/users/zpw9n/', meta: {} },
                          },
                        },
                        registration: {
                          data: { id: 'e4ygz', type: 'registrations' },
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/e4ygz/',
                              meta: {},
                            },
                          },
                        },
                        registration_schema: {
                          data: { id: '5e13965879bee100010a790f', type: 'registration-schemas' },
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/schemas/registrations/5e13965879bee100010a790f/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'schema-responses',
                    },
                    meta: { version: '2.0' },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a new Schema Response',
      tags: ['Schema Responses'],
    }),
    validator(
      'json',
      z
        .object({
          attributes: z
            .object({
              date_created: z
                .int()
                .meta({ description: 'The date the Schema Response was created', readOnly: false })
                .exactOptional(),
              date_modified: z
                .int()
                .meta({
                  description: 'The date the Schema Response was most recently changed.',
                  readOnly: false,
                })
                .exactOptional(),
              date_submitted: z
                .int()
                .meta({
                  description: 'The date the Schema Response was submitted for approval.',
                  readOnly: false,
                })
                .exactOptional(),
              is_original_response: z
                .boolean()
                .meta({
                  description:
                    'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                  readOnly: false,
                })
                .exactOptional(),
              is_pending_current_user_approval: z
                .boolean()
                .meta({
                  description:
                    'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                  readOnly: false,
                })
                .exactOptional(),
              reviews_state: z
                .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
                .meta({
                  description:
                    'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                  readOnly: false,
                })
                .exactOptional(),
              revision_justification: z
                .string()
                .meta({
                  description:
                    'A user provided string representing the reason a new Schema Response was needed.',
                  readOnly: false,
                })
                .exactOptional(),
              revision_responses: z
                .object({})
                .meta({
                  description:
                    'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                })
                .exactOptional(),
              updated_response_keys: z
                .array(z.any())
                .meta({
                  description:
                    'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the Schema Response.', readOnly: false }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the Schema Response.', readOnly: true })
            .exactOptional(),
          links: z
            .object({
              self: z
                .url()
                .meta({
                  description: 'A link to the detail page for a Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the Schema Response entity.',
              readOnly: false,
            })
            .exactOptional(),
          relationships: z
            .object({
              actions: z
                .url()
                .meta({
                  description:
                    'A link to the Registration Schema Actions endpoint for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              initiated_by: z
                .url()
                .meta({
                  description:
                    'A link to the User who initiated the creation of the Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              registration: z
                .url()
                .meta({
                  description: 'A link to the Registration for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              registration_schema: z
                .url()
                .meta({
                  description: 'A link to the Registration Schema for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Links to other entities or entity collections that have a relationship to the file entity.',
              readOnly: false,
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the Schema Response (`schema-response`).',
              readOnly: false,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                attributes: {
                  revision_justification: 'I made a mistake.',
                  revision_responses: { Q1: 'updated response' },
                },
                type: 'schema-responses',
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id',
    describeRoute({
      description:
        "This retrieves a single Schema response using it's id.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      operationId: 'schema_responses_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z
                  .object({
                    attributes: z
                      .object({
                        date_created: z
                          .int()
                          .meta({
                            description: 'The date the Schema Response was created',
                            readOnly: false,
                          })
                          .exactOptional(),
                        date_modified: z
                          .int()
                          .meta({
                            description: 'The date the Schema Response was most recently changed.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        date_submitted: z
                          .int()
                          .meta({
                            description: 'The date the Schema Response was submitted for approval.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        is_original_response: z
                          .boolean()
                          .meta({
                            description:
                              'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        is_pending_current_user_approval: z
                          .boolean()
                          .meta({
                            description:
                              'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        reviews_state: z
                          .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
                          .meta({
                            description:
                              'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        revision_justification: z
                          .string()
                          .meta({
                            description:
                              'A user provided string representing the reason a new Schema Response was needed.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        revision_responses: z
                          .object({})
                          .meta({
                            description:
                              'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                          })
                          .exactOptional(),
                        updated_response_keys: z
                          .array(z.any())
                          .meta({
                            description:
                              'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'The properties of the Schema Response.',
                        readOnly: false,
                      }),
                    id: z
                      .string()
                      .meta({
                        description: 'The unique identifier of the Schema Response.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    links: z
                      .object({
                        self: z
                          .url()
                          .meta({
                            description: 'A link to the detail page for a Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'URLs to alternative representations of the Schema Response entity.',
                        readOnly: false,
                      })
                      .exactOptional(),
                    relationships: z
                      .object({
                        actions: z
                          .url()
                          .meta({
                            description:
                              'A link to the Registration Schema Actions endpoint for this Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        initiated_by: z
                          .url()
                          .meta({
                            description:
                              'A link to the User who initiated the creation of the Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        registration: z
                          .url()
                          .meta({
                            description: 'A link to the Registration for this Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        registration_schema: z
                          .url()
                          .meta({
                            description:
                              'A link to the Registration Schema for this Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Links to other entities or entity collections that have a relationship to the file entity.',
                        readOnly: false,
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'The type identifier of the Schema Response (`schema-response`).',
                        readOnly: false,
                      }),
                  })
                  .meta({
                    examples: [
                      {
                        data: {
                          attributes: {
                            revision_justification: 'I made a mistake.',
                            revision_responses: { Q1: 'updated response' },
                          },
                          type: 'schema-responses',
                        },
                      },
                    ],
                  }),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        date_created: '2021-12-13T19:31:42.058Z',
                        date_modified: '2021-12-13T19:53:05.015Z',
                        date_submitted: '2021-12-13T19:53:02.837Z',
                        is_original_response: false,
                        is_pending_current_user_approval: false,
                        reviews_state: 'approved',
                        revision_justification: 'I made a mistake',
                        revision_responses: { q1: 'Answer 1', q2: 'Answer 2' },
                      },
                      id: '61b79f9eadbb5701424a2d5e',
                      links: {
                        self: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d5e/',
                      },
                      relationships: {
                        actions: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d5e/actions/',
                              meta: {},
                            },
                          },
                        },
                        initiated_by: {
                          links: {
                            data: { id: 'swrv7', type: 'users' },
                            related: { href: 'https://api.osf.io/v2/users/swrv7/', meta: {} },
                          },
                        },
                        registration: {
                          links: {
                            data: { id: 'jxtek', type: 'registration' },
                            related: {
                              href: 'https://api.osf.io/v2/registrations/jxtek/',
                              meta: {},
                            },
                          },
                        },
                        registration_schema: {
                          links: {
                            data: { id: '5e795fc0d2833800195735d0', type: 'registration-schemas' },
                            related: {
                              href: 'https://api.osf.io/v2/schemas/registrations/5e795fc0d2833800195735d0/',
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
      summary: 'Retrieve a Schema Response',
      tags: ['Schema Responses'],
    }),
    validator('param', z.object({ schema_response_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schema_responses/:schema_response_id',
    describeRoute({
      description:
        'This endpoint deletes a new Schema Response. Schema Responses can only be deleted in the `in_progress` state. Once a Schema Response is transitioned to an `approved` it is immutable and another Schema Response must be created to update the Schema Response for that registration.\n#### Returns\nReturns a JSON object with a `data` key containing an updated representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'schema_response_delete',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete a Incomplete Schema Response',
      tags: ['Schema Responses'],
    }),
    validator('param', z.object({ schema_response_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schema_responses/:schema_response_id',
    describeRoute({
      description:
        'Patching to this endpoint allows one to directly edit the revision responses on the Schema Response of a Registration if that Schema Response is in an `in_progress` state.\n#### Returns\nReturns a JSON object with a `data` key containing an updated representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'schema_response_patch',
      responses: {
        '201': {
          content: {
            '*/*': {
              schema: resolver(
                z
                  .object({
                    attributes: z
                      .object({
                        date_created: z
                          .int()
                          .meta({
                            description: 'The date the Schema Response was created',
                            readOnly: false,
                          })
                          .exactOptional(),
                        date_modified: z
                          .int()
                          .meta({
                            description: 'The date the Schema Response was most recently changed.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        date_submitted: z
                          .int()
                          .meta({
                            description: 'The date the Schema Response was submitted for approval.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        is_original_response: z
                          .boolean()
                          .meta({
                            description:
                              'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        is_pending_current_user_approval: z
                          .boolean()
                          .meta({
                            description:
                              'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        reviews_state: z
                          .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
                          .meta({
                            description:
                              'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        revision_justification: z
                          .string()
                          .meta({
                            description:
                              'A user provided string representing the reason a new Schema Response was needed.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        revision_responses: z
                          .object({})
                          .meta({
                            description:
                              'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                          })
                          .exactOptional(),
                        updated_response_keys: z
                          .array(z.any())
                          .meta({
                            description:
                              'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'The properties of the Schema Response.',
                        readOnly: false,
                      }),
                    id: z
                      .string()
                      .meta({
                        description: 'The unique identifier of the Schema Response.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    links: z
                      .object({
                        self: z
                          .url()
                          .meta({
                            description: 'A link to the detail page for a Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'URLs to alternative representations of the Schema Response entity.',
                        readOnly: false,
                      })
                      .exactOptional(),
                    relationships: z
                      .object({
                        actions: z
                          .url()
                          .meta({
                            description:
                              'A link to the Registration Schema Actions endpoint for this Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        initiated_by: z
                          .url()
                          .meta({
                            description:
                              'A link to the User who initiated the creation of the Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        registration: z
                          .url()
                          .meta({
                            description: 'A link to the Registration for this Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        registration_schema: z
                          .url()
                          .meta({
                            description:
                              'A link to the Registration Schema for this Schema Response.',
                            readOnly: false,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Links to other entities or entity collections that have a relationship to the file entity.',
                        readOnly: false,
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'The type identifier of the Schema Response (`schema-response`).',
                        readOnly: false,
                      }),
                  })
                  .meta({
                    examples: [
                      {
                        data: {
                          attributes: {
                            revision_justification: 'I made a mistake.',
                            revision_responses: { Q1: 'updated response' },
                          },
                          type: 'schema-responses',
                        },
                      },
                    ],
                  }),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        date_created: '2021-12-13T19:31:42.058Z',
                        date_modified: '2021-12-13T19:53:05.015Z',
                        date_submitted: '2021-12-13T19:53:02.837Z',
                        is_original_response: false,
                        is_pending_current_user_approval: false,
                        reviews_state: 'in_progress',
                        revision_justification: 'I made a mistake',
                        revision_responses: { q1: 'updated respons', q2: 'Answer 2' },
                      },
                      id: '61b79f9eadbb5701424a2d5e',
                      links: {
                        self: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d5e/',
                      },
                      relationships: {
                        actions: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d5e/actions/',
                              meta: {},
                            },
                          },
                        },
                        initiated_by: {
                          links: {
                            data: { id: 'swrv7', type: 'users' },
                            related: { href: 'https://api.osf.io/v2/users/swrv7/', meta: {} },
                          },
                        },
                        registration: {
                          links: {
                            data: { id: 'jxtek', type: 'registration' },
                            related: {
                              href: 'https://api.osf.io/v2/registrations/jxtek/',
                              meta: {},
                            },
                          },
                        },
                        registration_schema: {
                          links: {
                            data: { id: '5e795fc0d2833800195735d0', type: 'registration-schemas' },
                            related: {
                              href: 'https://api.osf.io/v2/schemas/registrations/5e795fc0d2833800195735d0/',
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
      summary: "Update a Registration's Schema Response",
      tags: ['Schema Responses'],
    }),
    validator('param', z.object({ schema_response_id: z.string() })),
    validator(
      'json',
      z
        .object({
          attributes: z
            .object({
              date_created: z
                .int()
                .meta({ description: 'The date the Schema Response was created', readOnly: false })
                .exactOptional(),
              date_modified: z
                .int()
                .meta({
                  description: 'The date the Schema Response was most recently changed.',
                  readOnly: false,
                })
                .exactOptional(),
              date_submitted: z
                .int()
                .meta({
                  description: 'The date the Schema Response was submitted for approval.',
                  readOnly: false,
                })
                .exactOptional(),
              is_original_response: z
                .boolean()
                .meta({
                  description:
                    'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                  readOnly: false,
                })
                .exactOptional(),
              is_pending_current_user_approval: z
                .boolean()
                .meta({
                  description:
                    'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                  readOnly: false,
                })
                .exactOptional(),
              reviews_state: z
                .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
                .meta({
                  description:
                    'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                  readOnly: false,
                })
                .exactOptional(),
              revision_justification: z
                .string()
                .meta({
                  description:
                    'A user provided string representing the reason a new Schema Response was needed.',
                  readOnly: false,
                })
                .exactOptional(),
              revision_responses: z
                .object({})
                .meta({
                  description:
                    'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
                })
                .exactOptional(),
              updated_response_keys: z
                .array(z.any())
                .meta({
                  description:
                    'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the Schema Response.', readOnly: false }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the Schema Response.', readOnly: true })
            .exactOptional(),
          links: z
            .object({
              self: z
                .url()
                .meta({
                  description: 'A link to the detail page for a Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the Schema Response entity.',
              readOnly: false,
            })
            .exactOptional(),
          relationships: z
            .object({
              actions: z
                .url()
                .meta({
                  description:
                    'A link to the Registration Schema Actions endpoint for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              initiated_by: z
                .url()
                .meta({
                  description:
                    'A link to the User who initiated the creation of the Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              registration: z
                .url()
                .meta({
                  description: 'A link to the Registration for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
              registration_schema: z
                .url()
                .meta({
                  description: 'A link to the Registration Schema for this Schema Response.',
                  readOnly: false,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Links to other entities or entity collections that have a relationship to the file entity.',
              readOnly: false,
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the Schema Response (`schema-response`).',
              readOnly: false,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                attributes: {
                  revision_justification: 'I made a mistake.',
                  revision_responses: { Q1: 'updated response' },
                },
                type: 'schema-responses',
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/actions/',
    describeRoute({
      description:
        'This retrieves a paginated list of all Schema Response Actions created for a Schema Response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response Actions, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'schema_response_action_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  attributes: z
                    .object({
                      auto: z
                        .boolean()
                        .meta({
                          description: 'Bool of representing whether a user created the action.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      comment: z
                        .string()
                        .meta({
                          description: 'A comment made explaining the reasoning of the action.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      date_created: z
                        .string()
                        .meta({ description: 'The date the action was created.', readOnly: true })
                        .exactOptional(),
                      from_state: z
                        .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
                        .meta({
                          description:
                            'The name of the state of the Schema Response prior to the creation of the action.',
                          readOnly: false,
                        })
                        .exactOptional(),
                      to_state: z
                        .enum(['in_progress', 'approved', 'pending_moderation'])
                        .meta({
                          description:
                            'The name of the state of the Schema Response after the creation of the action',
                          readOnly: false,
                        })
                        .exactOptional(),
                      trigger: z
                        .enum(['submit', 'approve', 'accept', 'admin_reject', 'moderator_reject'])
                        .meta({
                          description: 'The name of the trigger that caused the action.',
                          readOnly: false,
                        })
                        .exactOptional(),
                      visible: z
                        .boolean()
                        .meta({
                          description: 'Bool of representing whether the action is visible.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({ readOnly: true })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description: 'The unique identifier of the Schema Response Action.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  links: z
                    .object({
                      self: z
                        .url()
                        .meta({
                          description: 'A link to the detail page for a Registration Schema.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'URLs to alternative representations of the Registration Schema entity.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  relationships: z
                    .object({
                      creator: z
                        .url()
                        .meta({ description: 'A link to the node the file is on.', readOnly: true })
                        .exactOptional(),
                      target: z
                        .url()
                        .meta({ description: 'A link to the node the file is on.', readOnly: true })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Links to other entities or entity collections that have a relationship to the Schema Response Action entity.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'The type identifier of the Schema Response Action (`schema-response-actions`).',
                      readOnly: true,
                    })
                    .exactOptional(),
                }),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        attributes: {
                          auto: false,
                          comment: '',
                          date_created: '2021-12-15T13:17:21.845573Z',
                          date_modified: '2021-12-15T13:17:21.845622Z',
                          from_state: 'in_progress',
                          to_state: 'unapproved',
                          trigger: 'submit',
                          visible: true,
                        },
                        embeds: {
                          creator: {
                            data: {
                              attributes: {
                                active: true,
                                date_registered: '2017-02-02T21:32:45.495000Z',
                                education: [],
                                employment: [
                                  {
                                    department: 'Social Neuroscience Lab',
                                    endMonth: 0,
                                    endYear: '',
                                    institution:
                                      'Institute of Psychology, Polish Academy of Sciences',
                                    ongoing: true,
                                    startMonth: 9,
                                    startYear: '2016',
                                    title: 'Head',
                                  },
                                ],
                                family_name: 'Okruszek',
                                full_name: 'Lukasz Okruszek',
                                given_name: 'Łukasz',
                                locale: 'pl',
                                middle_names: '',
                                social: {
                                  academiaInstitution: '',
                                  academiaProfileID: '',
                                  baiduScholar: '',
                                  github: [],
                                  impactStory: '',
                                  linkedIn: [],
                                  orcid: '0000-0002-7136-2864',
                                  profileWebsites: [],
                                  researchGate: 'Lukasz-Okruszek',
                                  researcherId: '',
                                  scholar: 'CHyWD84AAAAJ&amp;hl',
                                  ssrn: '',
                                  twitter: [],
                                },
                                suffix: '',
                                timezone: 'Europe/Budapest',
                              },
                              id: 'zfsr2',
                              links: {
                                html: 'https://osf.io/zfsr2/',
                                profile_image:
                                  'https://secure.gravatar.com/avatar/8a25f4601ac997f113b3145aa5cf907e?d=identicon',
                                self: 'https://api.osf.io/v2/users/zfsr2/',
                              },
                              relationships: {
                                groups: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/zfsr2/groups/',
                                      meta: {},
                                    },
                                  },
                                },
                                institutions: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/zfsr2/institutions/',
                                      meta: {},
                                    },
                                    self: {
                                      href: 'https://api.osf.io/v2/users/zfsr2/relationships/institutions/',
                                      meta: {},
                                    },
                                  },
                                },
                                nodes: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/zfsr2/nodes/',
                                      meta: {},
                                    },
                                  },
                                },
                                preprints: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/zfsr2/preprints/',
                                      meta: {},
                                    },
                                  },
                                },
                                quickfiles: {
                                  links: {
                                    download: {
                                      href: 'https://files.osf.io/v1/resources/ytg45jbs3r/providers/osfstorage/?zip=',
                                      meta: {},
                                    },
                                    related: {
                                      href: 'https://api.osf.io/v2/users/zfsr2/quickfiles/',
                                      meta: {},
                                    },
                                    upload: {
                                      href: 'https://files.osf.io/v1/resources/ytg45jbs3r/providers/osfstorage/',
                                      meta: {},
                                    },
                                  },
                                },
                                registrations: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/zfsr2/registrations/',
                                      meta: {},
                                    },
                                  },
                                },
                              },
                              type: 'users',
                            },
                          },
                        },
                        id: '61b9eae1a7d8ac025c4c46d3',
                        links: { self: 'https://api.osf.io/v2/actions/61b9eae1a7d8ac025c4c46d3/' },
                        relationships: {
                          creator: {
                            data: { id: 'zfsr2', type: 'users' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/zfsr2/', meta: {} },
                            },
                          },
                          target: {
                            data: { id: '61b9cd62eb66180215222669', type: 'schema_responses' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/schema_responses/61b9cd62eb66180215222669/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'schema-response-actions',
                      },
                      {
                        attributes: {
                          auto: false,
                          comment: '',
                          date_created: '2021-12-15T13:17:37.195568Z',
                          date_modified: '2021-12-15T13:17:37.195597Z',
                          from_state: 'unapproved',
                          to_state: 'approved',
                          trigger: 'approve',
                          visible: true,
                        },
                        embeds: {
                          creator: {
                            data: {
                              attributes: {
                                active: true,
                                date_registered: '2017-02-02T21:32:45.495000Z',
                                education: [],
                                employment: [
                                  {
                                    department: 'Denfense',
                                    endMonth: 0,
                                    endYear: '',
                                    institution: 'Institute of the Stars',
                                    ongoing: true,
                                    startMonth: 9,
                                    startYear: '2017',
                                    title: 'Developer',
                                  },
                                ],
                                family_name: 'User',
                                full_name: 'Test User',
                                given_name: 'Test',
                                locale: 'pl',
                                middle_names: '',
                                social: {
                                  academiaInstitution: '',
                                  academiaProfileID: '',
                                  baiduScholar: '',
                                  github: [],
                                  impactStory: '',
                                  linkedIn: [],
                                  orcid: '0000-0002-7136-286X',
                                  profileWebsites: [],
                                  researchGate: 'test-user',
                                  researcherId: '',
                                  scholar: '',
                                  ssrn: '',
                                  twitter: [],
                                },
                                suffix: '',
                                timezone: 'Europe/Budapest',
                              },
                              id: 'zfsr2',
                              links: {
                                html: 'https://osf.io/zfsr2/',
                                profile_image:
                                  'https://secure.gravatar.com/avatar/8a25f4601ac997f113b3145aa5cf907e?d=identicon',
                                self: 'https://api.osf.io/v2/users/sfsr2/',
                              },
                              relationships: {
                                groups: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/sfsr2/groups/',
                                      meta: {},
                                    },
                                  },
                                },
                                institutions: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/sfsr2/institutions/',
                                      meta: {},
                                    },
                                    self: {
                                      href: 'https://api.osf.io/v2/users/sfsr2/relationships/institutions/',
                                      meta: {},
                                    },
                                  },
                                },
                                nodes: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/sfsr2/nodes/',
                                      meta: {},
                                    },
                                  },
                                },
                                preprints: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/sfsr2/preprints/',
                                      meta: {},
                                    },
                                  },
                                },
                                quickfiles: {
                                  links: {
                                    download: {
                                      href: 'https://files.osf.io/v1/resources/ytg45jbs3r/providers/osfstorage/?zip=',
                                      meta: {},
                                    },
                                    related: {
                                      href: 'https://api.osf.io/v2/users/sfsr2/quickfiles/',
                                      meta: {},
                                    },
                                    upload: {
                                      href: 'https://files.osf.io/v1/resources/ytg45jbs3r/providers/osfstorage/',
                                      meta: {},
                                    },
                                  },
                                },
                                registrations: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/sfsr2/registrations/',
                                      meta: {},
                                    },
                                  },
                                },
                              },
                              type: 'users',
                            },
                          },
                        },
                        id: '61b9eaf13cddaa026ef7245d',
                        links: { self: 'https://api.osf.io/v2/actions/61b9eaf13cddaa026ef7245d/' },
                        relationships: {
                          creator: {
                            data: { id: 'zfsr2', type: 'users' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/zfsr2/', meta: {} },
                            },
                          },
                          target: {
                            data: { id: '61b9cd62eb66180215222669', type: 'schema_responses' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/schema_responses/61b9cd62eb66180215222669/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'schema-response-actions',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      next: null,
                      prev: null,
                      self: 'https://api.osf.io/v2/schema_responses/61b9cd62eb66180215222669/actions/',
                    },
                    meta: { per_page: 10, total: 2, version: '2.20' },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a list of Schema Response Actions for a Schema Response',
      tags: ['Schema Response Actions'],
    }),
    validator('param', z.object({ schema_response_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schema_responses/:schema_response_id/actions/',
    describeRoute({
      description:
        'This creates a new Schema Response Action in order to trigger a state transition for a Schema Response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response Actions, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      responses: { '201': { description: 'OK' } },
      summary: 'Create a new Schema Response Action',
      tags: ['Schema Response Actions'],
    }),
    validator('param', z.object({ schema_response_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/actions/:schema_response_action_id',
    describeRoute({
      description:
        "Retrieves a Schema Response Action by it's ID.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response Actions, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  attributes: z
                    .object({
                      auto: z
                        .boolean()
                        .meta({
                          description: 'Bool of representing whether a user created the action.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      comment: z
                        .string()
                        .meta({
                          description: 'A comment made explaining the reasoning of the action.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      date_created: z
                        .string()
                        .meta({ description: 'The date the action was created.', readOnly: true })
                        .exactOptional(),
                      from_state: z
                        .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
                        .meta({
                          description:
                            'The name of the state of the Schema Response prior to the creation of the action.',
                          readOnly: false,
                        })
                        .exactOptional(),
                      to_state: z
                        .enum(['in_progress', 'approved', 'pending_moderation'])
                        .meta({
                          description:
                            'The name of the state of the Schema Response after the creation of the action',
                          readOnly: false,
                        })
                        .exactOptional(),
                      trigger: z
                        .enum(['submit', 'approve', 'accept', 'admin_reject', 'moderator_reject'])
                        .meta({
                          description: 'The name of the trigger that caused the action.',
                          readOnly: false,
                        })
                        .exactOptional(),
                      visible: z
                        .boolean()
                        .meta({
                          description: 'Bool of representing whether the action is visible.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({ readOnly: true })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description: 'The unique identifier of the Schema Response Action.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  links: z
                    .object({
                      self: z
                        .url()
                        .meta({
                          description: 'A link to the detail page for a Registration Schema.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'URLs to alternative representations of the Registration Schema entity.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  relationships: z
                    .object({
                      creator: z
                        .url()
                        .meta({ description: 'A link to the node the file is on.', readOnly: true })
                        .exactOptional(),
                      target: z
                        .url()
                        .meta({ description: 'A link to the node the file is on.', readOnly: true })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Links to other entities or entity collections that have a relationship to the Schema Response Action entity.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'The type identifier of the Schema Response Action (`schema-response-actions`).',
                      readOnly: true,
                    })
                    .exactOptional(),
                }),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        auto: false,
                        comment: '',
                        date_created: '2021-12-15T13:17:21.845573Z',
                        date_modified: '2021-12-15T13:17:21.845622Z',
                        from_state: 'in_progress',
                        to_state: 'unapproved',
                        trigger: 'submit',
                        visible: true,
                      },
                      embeds: {
                        creator: {
                          data: {
                            attributes: {
                              active: true,
                              date_registered: '2017-02-02T21:32:45.495000Z',
                              education: [],
                              employment: [
                                {
                                  department: 'Social Neuroscience Lab',
                                  endMonth: 0,
                                  endYear: '',
                                  institution:
                                    'Institute of Psychology, Polish Academy of Sciences',
                                  ongoing: true,
                                  startMonth: 9,
                                  startYear: '2016',
                                  title: 'Head',
                                },
                              ],
                              family_name: 'Okruszek',
                              full_name: 'Lukasz Okruszek',
                              given_name: 'Łukasz',
                              locale: 'pl',
                              middle_names: '',
                              social: {
                                academiaInstitution: '',
                                academiaProfileID: '',
                                baiduScholar: '',
                                github: [],
                                impactStory: '',
                                linkedIn: [],
                                orcid: '0000-0002-7136-2864',
                                profileWebsites: [],
                                researchGate: 'Lukasz-Okruszek',
                                researcherId: '',
                                scholar: 'CHyWD84AAAAJ&amp;hl',
                                ssrn: '',
                                twitter: [],
                              },
                              suffix: '',
                              timezone: 'Europe/Budapest',
                            },
                            id: 'zfsr2',
                            links: {
                              html: 'https://osf.io/zfsr2/',
                              profile_image:
                                'https://secure.gravatar.com/avatar/8a25f4601ac997f113b3145aa5cf907e?d=identicon',
                              self: 'https://api.osf.io/v2/users/zfsr2/',
                            },
                            relationships: {
                              groups: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/zfsr2/groups/',
                                    meta: {},
                                  },
                                },
                              },
                              institutions: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/zfsr2/institutions/',
                                    meta: {},
                                  },
                                  self: {
                                    href: 'https://api.osf.io/v2/users/zfsr2/relationships/institutions/',
                                    meta: {},
                                  },
                                },
                              },
                              nodes: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/zfsr2/nodes/',
                                    meta: {},
                                  },
                                },
                              },
                              preprints: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/zfsr2/preprints/',
                                    meta: {},
                                  },
                                },
                              },
                              quickfiles: {
                                links: {
                                  download: {
                                    href: 'https://files.osf.io/v1/resources/ytg45jbs3r/providers/osfstorage/?zip=',
                                    meta: {},
                                  },
                                  related: {
                                    href: 'https://api.osf.io/v2/users/zfsr2/quickfiles/',
                                    meta: {},
                                  },
                                  upload: {
                                    href: 'https://files.osf.io/v1/resources/ytg45jbs3r/providers/osfstorage/',
                                    meta: {},
                                  },
                                },
                              },
                              registrations: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/zfsr2/registrations/',
                                    meta: {},
                                  },
                                },
                              },
                            },
                            type: 'users',
                          },
                        },
                        links: { self: 'https://api.osf.io/v2/actions/61b9eae1a7d8ac025c4c46d3/' },
                      },
                      id: '61b9eae1a7d8ac025c4c46d3',
                      relationships: {
                        creator: {
                          data: { id: 'zfsr2', type: 'users' },
                          links: {
                            related: { href: 'https://api.osf.io/v2/users/zfsr2/', meta: {} },
                          },
                        },
                        target: {
                          data: { id: '61b9cd62eb66180215222669', type: 'schema_responses' },
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/schema_responses/61b9cd62eb66180215222669/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'schema-response-actions',
                    },
                    links: {
                      first: null,
                      last: null,
                      next: null,
                      prev: null,
                      self: 'https://api.osf.io/v2/schema_responses/61b9cd62eb66180215222669/actions/',
                    },
                    meta: { per_page: 10, total: 2, version: '2.20' },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'A Schema Response Action from a Schema Response',
      tags: ['Schema Response Actions'],
    }),
    validator(
      'param',
      z.object({ schema_response_id: z.string(), schema_response_action_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/schema_blocks/',
    describeRoute({
      description:
        'This returns a list of all the Registration Schema Blocks are contained in Registration Schema.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Registration Schemas, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'schema_response_blocks_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  attributes: z
                    .object({
                      block_type: z
                        .enum([
                          'page-heading',
                          'section-heading',
                          'subsection-heading',
                          'paragraph',
                          'question-label',
                          'short-text-input',
                          'long-text-input',
                          'file-input',
                          'contributors-input',
                          'single-select-input',
                          'multi-select-input',
                          'select-input-option',
                          'select-other-option',
                        ])
                        .meta({
                          description:
                            'A string that represents the type of input that the schema will take and the UI element that appears to the user on the frontend.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      display_text: z
                        .string()
                        .meta({
                          description:
                            'The text that will accompany the UI element displayed on this Registration Schema Block.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      example_text: z
                        .string()
                        .meta({
                          description:
                            'The text that will accompany the UI element displayed on this Registration Schema Block.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      index: z
                        .int()
                        .meta({
                          description:
                            'Integer beginning at zero that represents the order of Registration Schema Block in the Registration Schema.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      registration_response_key: z
                        .string()
                        .meta({
                          description:
                            "This string is the the block key for the Registration Schema Block's corresponding block on the Schema Response.",
                          readOnly: true,
                        })
                        .exactOptional(),
                      required: z
                        .boolean()
                        .meta({
                          description:
                            'Bool that represents if this field is required for creation of a Schema Response.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      schema_block_group_key: z
                        .string()
                        .meta({
                          description:
                            'This string indicates if a block is part of a block group, block groups may contain the different options dropdown menu or a group of inputs and display elements that are validated together.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'The attributes of the Registration Schema Block.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description: 'The unique identifier of the Registration Schema Block.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  links: z
                    .object({
                      self: z
                        .url()
                        .meta({
                          description: 'A link to the detail page for a Registration Schema Block.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'URLs to alternative representations of the  Registration Schema Block.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  relationships: z
                    .object({
                      schema: z
                        .url()
                        .meta({
                          description:
                            'A link to the schema the the Registration Schema Block is on.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Links to other entities or entity collections that have a relationship to the Schema Response Action.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'The type identifier of the Registration Schema Block (`schema-blocks`).',
                      readOnly: true,
                    })
                    .exactOptional(),
                }),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        attributes: {
                          block_type: 'page-heading',
                          display_text: 'Background and Study Intent',
                          help_text: '',
                          index: 0,
                          registration_response_key: null,
                          required: false,
                          schema_block_group_key: '',
                        },
                        id: '61b79f9eadbb5701424a2d5e',
                        links: {
                          self: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d5e/',
                        },
                        relationships: {
                          schema: {
                            links: {
                              data: {
                                id: '6176c9d45e01f100091d4f94',
                                type: 'registration-schemas',
                              },
                              related: {
                                href: 'https://api.osf.io/v2/schemas/registrations/6176c9d45e01f100091d4f94/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'schema-blocks',
                      },
                      {
                        attributes: {
                          block_type: 'question-label',
                          display_text: 'Question 1',
                          help_text: 'I am a question',
                          index: 1,
                          registration_response_key: null,
                          required: false,
                          schema_block_group_key: '',
                        },
                        id: '61b79f9eadbb5701424a2d53',
                        links: {
                          self: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d53/',
                        },
                        relationships: {
                          schema: {
                            links: {
                              data: {
                                id: '6176c9d45e01f100091d4f94',
                                type: 'registration-schemas',
                              },
                              related: {
                                href: 'https://api.osf.io/v2/schemas/registrations/6176c9d45e01f100091d4f94/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'schema-blocks',
                      },
                      {
                        attributes: {
                          block_type: 'long-text-input',
                          display_text: '',
                          help_text: '',
                          index: 2,
                          registration_response_key: 'Q1',
                          required: false,
                          schema_block_group_key: '',
                        },
                        id: '61b79f9eadbb5701424a2d53',
                        links: {
                          self: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d53/',
                        },
                        relationships: {
                          schema: {
                            links: {
                              data: {
                                id: '6176c9d45e01f100091d4f94',
                                type: 'registration-schemas',
                              },
                              related: {
                                href: 'https://api.osf.io/v2/schemas/registrations/6176c9d45e01f100091d4f94/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'schema-blocks',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      next: null,
                      prev: null,
                      self: 'https://api.osf.io/v2/schemas/registrations/6176c9d45e01f100091d4f94/schema_blocks/',
                    },
                    meta: { per_page: 10, total: 3, version: 2.2 },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a list of Registration Schema Blocks for a Schema Response',
      tags: ['Registration Schema Blocks'],
    }),
    validator('param', z.object({ schema_response_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schema_responses/:schema_response_id/schema_blocks/:schema_response_block_id',
    describeRoute({
      description:
        "This returns a Registration Schema Block by it's ID.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Registration Schemas, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  attributes: z
                    .object({
                      block_type: z
                        .enum([
                          'page-heading',
                          'section-heading',
                          'subsection-heading',
                          'paragraph',
                          'question-label',
                          'short-text-input',
                          'long-text-input',
                          'file-input',
                          'contributors-input',
                          'single-select-input',
                          'multi-select-input',
                          'select-input-option',
                          'select-other-option',
                        ])
                        .meta({
                          description:
                            'A string that represents the type of input that the schema will take and the UI element that appears to the user on the frontend.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      display_text: z
                        .string()
                        .meta({
                          description:
                            'The text that will accompany the UI element displayed on this Registration Schema Block.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      example_text: z
                        .string()
                        .meta({
                          description:
                            'The text that will accompany the UI element displayed on this Registration Schema Block.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      index: z
                        .int()
                        .meta({
                          description:
                            'Integer beginning at zero that represents the order of Registration Schema Block in the Registration Schema.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      registration_response_key: z
                        .string()
                        .meta({
                          description:
                            "This string is the the block key for the Registration Schema Block's corresponding block on the Schema Response.",
                          readOnly: true,
                        })
                        .exactOptional(),
                      required: z
                        .boolean()
                        .meta({
                          description:
                            'Bool that represents if this field is required for creation of a Schema Response.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      schema_block_group_key: z
                        .string()
                        .meta({
                          description:
                            'This string indicates if a block is part of a block group, block groups may contain the different options dropdown menu or a group of inputs and display elements that are validated together.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'The attributes of the Registration Schema Block.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description: 'The unique identifier of the Registration Schema Block.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  links: z
                    .object({
                      self: z
                        .url()
                        .meta({
                          description: 'A link to the detail page for a Registration Schema Block.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'URLs to alternative representations of the  Registration Schema Block.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  relationships: z
                    .object({
                      schema: z
                        .url()
                        .meta({
                          description:
                            'A link to the schema the the Registration Schema Block is on.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Links to other entities or entity collections that have a relationship to the Schema Response Action.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'The type identifier of the Registration Schema Block (`schema-blocks`).',
                      readOnly: true,
                    })
                    .exactOptional(),
                }),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        block_type: 'page-heading',
                        display_text: 'Background and Study Intent',
                        help_text: '',
                        index: 0,
                        registration_response_key: null,
                        required: false,
                        schema_block_group_key: '',
                      },
                      id: '61b79f9eadbb5701424a2d5e',
                      links: {
                        self: 'https://api.osf.io/v2/schema_responses/61b79f9eadbb5701424a2d5e/',
                      },
                      relationships: {
                        schema: {
                          links: {
                            data: { id: '6176c9d45e01f100091d4f94', type: 'registration-schemas' },
                            related: {
                              href: 'https://api.osf.io/v2/schemas/registrations/6176c9d45e01f100091d4f94/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'schema-blocks',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a Registration Schema Block',
      tags: ['Registration Schema Blocks'],
    }),
    validator(
      'param',
      z.object({ schema_response_id: z.string(), schema_response_block_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
