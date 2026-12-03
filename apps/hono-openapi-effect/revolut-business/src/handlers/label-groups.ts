import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateLabelGroupRequestSchema,
  CreateLabelRequestSchema,
  ErrorWithIdSchema,
  LabelGroupResponseSchema,
  LabelResponseSchema,
  PageTokenSchema,
  UpdateLabelGroupRequestSchema,
  UpdateLabelRequestSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  TooManyRequestsResponse,
  InternalServerErrorResponse,
  ServiceUnavailableResponse,
  ResourceCreatedResponseResponse,
} from '../components'

export const labelGroupsHandler = new Hono()
  .get(
    '/label-groups',
    describeRoute({
      summary: 'Retrieve a list of label groups',
      operationId: 'getLabelGroups',
      description:
        "Get available label groups based on the provided query criteria.\n\nThe label groups are sorted by the `created_at` date in reverse chronological order, and they're **paginated**.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Read | `labels:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      responses: {
        '200': {
          description: 'List of label groups',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_page_token: Schema.optionalKey(PageTokenSchema),
                    label_groups: Schema.Array(LabelGroupResponseSchema).annotate({
                      description: 'List of label groups.',
                    }),
                  }),
                ),
              ),
              examples: {
                results_with_next_page: {
                  summary: 'Results exceed page size (when limit=5) & next page available',
                  value: {
                    next_page_token:
                      'MjAyNi0wMS0wMVQwOToxMzoxNS40MDZaN2RhNTFjZGY0LTZiYjctNDRkNi04OWU1LTc2OWEzZGYxZDc5ZA',
                    label_groups: [
                      {
                        id: 'f0e1d2c3-b4a5-4678-9012-3456789abcde',
                        name: 'Department',
                        created_at: '2026-03-19T07:15:00.000000Z',
                        updated_at: '2026-03-19T08:45:22.111444Z',
                      },
                      {
                        id: 'f09ad1ad3-a1c0-4c09-b8f8-24b439e72690',
                        name: 'Employee',
                        created_at: '2026-03-11T10:33:51.121090Z',
                        updated_at: '2026-03-11T10:33:51.121090Z',
                      },
                      {
                        id: 'a1b2c3d4-e5f6-4a5b-bc6d-7e8f9a0b1c2d',
                        name: 'Project',
                        created_at: '2026-02-01T08:00:00.000000Z',
                        updated_at: '2026-02-01T08:00:00.000000Z',
                      },
                      {
                        id: '5f4e3d2c-1b0a-4987-8765-43210fedcba9',
                        name: 'Location',
                        created_at: '2026-01-15T10:20:30.123456Z',
                        updated_at: '2026-03-10T14:45:12.987654Z',
                      },
                      {
                        id: '98765432-abcd-ef01-2345-67890abcdef0',
                        name: 'Task',
                        created_at: '2025-12-20T11:11:11.000Z',
                        updated_at: '2026-03-15T09:30:00.555222Z',
                      },
                    ],
                  },
                },
                results_single_page: {
                  summary: 'Results fit within page size, no more pages available',
                  value: {
                    label_groups: [
                      {
                        id: 'f0e1d2c3-b4a5-4678-9012-3456789abcde',
                        name: 'Department',
                        created_at: '2026-03-19T07:15:00.000000Z',
                        updated_at: '2026-03-19T08:45:22.111444Z',
                      },
                      {
                        id: 'f09ad1ad3-a1c0-4c09-b8f8-24b439e72690',
                        name: 'Employee',
                        created_at: '2026-03-11T10:33:51.121090Z',
                        updated_at: '2026-03-11T10:33:51.121090Z',
                      },
                      {
                        id: 'a1b2c3d4-e5f6-4a5b-bc6d-7e8f9a0b1c2d',
                        name: 'Project',
                        created_at: '2026-02-01T08:00:00.000000Z',
                        updated_at: '2026-02-01T08:00:00.000000Z',
                      },
                      {
                        id: '5f4e3d2c-1b0a-4987-8765-43210fedcba9',
                        name: 'Location',
                        created_at: '2026-01-15T10:20:30.123456Z',
                        updated_at: '2026-03-10T14:45:12.987654Z',
                      },
                      {
                        id: '98765432-abcd-ef01-2345-67890abcdef0',
                        name: 'Task',
                        created_at: '2025-12-20T11:11:11.000Z',
                        updated_at: '2026-03-15T09:30:00.555222Z',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                bad_param_type: {
                  summary: 'Incorrect query parameter type',
                  value: {
                    error_id: '29146977-8042-446f-b362-af224b14c830',
                    code: 2101,
                    message: "Query parameter 'limit' must be an integer",
                  },
                },
                param_value_too_low: {
                  summary: 'Query parameter value too low',
                  value: {
                    error_id: 'b5a51cd1-9d0f-4074-adae-675e2921d71c',
                    code: 2101,
                    message: "Query parameter 'limit' must be at least 1",
                  },
                },
                param_value_too_high: {
                  summary: 'Query parameter value too high',
                  value: {
                    error_id: 'fa12f45e-4633-4f78-8d40-42dadc380511',
                    code: 2101,
                    message: "Query parameter 'limit' must be at most 500",
                  },
                },
                multiple_values_not_allowed: {
                  summary: 'Multiple values provided for a single-value query parameter',
                  value: {
                    error_id: 'c4da2d3c-1cd8-4bbc-ac43-233575e471b7',
                    code: 2101,
                    message: "Query parameter 'limit' must have a single value",
                  },
                },
                param_cannot_be_empty: {
                  summary: 'Query parameter provided without a value',
                  value: {
                    error_id: 'fa12f45e-0ebf-4f7c-88e0-3673c665f135',
                    code: 2101,
                    message: "Query parameter 'limit' must not be empty",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Accounting', 'Labels'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [10] }),
          page_token: Schema.optionalKey(PageTokenSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/label-groups',
    describeRoute({
      summary: 'Create a new label group',
      operationId: 'createLabelGroup',
      description:
        'Add a new group of labels that can be applied to your financial records, such as expenses.\n\n:::note\n- This operation is not supported for [externally managed label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings).\n- You can have up to 5 label groups at a time per business.\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      responses: {
        '201': ResourceCreatedResponseResponse,
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                param_required: {
                  summary: 'Required parameter is missing',
                  value: {
                    error_id: '69bc43d4-0ebf-4f7c-88e0-ebb7a1441a18',
                    code: 2101,
                    message: "'labels' is required",
                  },
                },
                bad_param_type: {
                  summary: 'Incorrect parameter type',
                  value: {
                    error_id: '69bc4467-8042-446f-b362-675e2921d71c',
                    code: 2101,
                    message: "'labels' must be an array",
                  },
                },
                invalid_json: {
                  summary: 'Invalid JSON',
                  value: {
                    error_id: '69bc1985-1313-42f0-8c0b-3673c665f135',
                    code: 2101,
                    message: 'Request body is not valid JSON',
                  },
                },
                param_value_too_short: {
                  summary: 'Parameter value too short',
                  value: {
                    error_id: '7acc6073-5290-45f8-8956-c79d487ef1e5',
                    code: 2101,
                    message: "'name' must be at least 1 character",
                  },
                },
                param_value_too_long: {
                  summary: 'Parameter value too long',
                  value: {
                    error_id: 'c4da2d3c-1cd8-4bbc-ac43-233575e471b7',
                    code: 2101,
                    message: "'name' must be at most 100 characters",
                  },
                },
                param_value_missing: {
                  summary: 'Parameter value too long',
                  value: {
                    error_id: 'c4da2d3c-1cd8-4bbc-ac43-233575e471b7',
                    code: 2101,
                    message: "'labels' must not be empty",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': {
          description:
            'Conflict\n\nRequest conflicts with the current state of the resource.\nReturned, for example, when a label group with the provided name already exists.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: '69bc49bc-4e57-4768-ab6e-f281da25aa2b',
                code: 3506,
                message: "Label group with name 'My Unique Label Group' already exists",
              },
            },
          },
        },
        '422': {
          description:
            "Unprocessable entity - label group cannot be created due to business rules \n\nReturned, for example, when you have an accounting software integration connected to your Revolut Business account, and labels are managed by that integration.\n\nThe request is well-formed and the server understands it, but the operation cannot be performed because the resource state doesn't permit it.\nRetrying the same request won't succeed.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                cannot_modify_externally_managed_resource: {
                  summary:
                    'Labels and label groups are managed by integration, cannot be created manually',
                  value: {
                    error_id: 'e950c41e-cfd6-4e04-bd79-2d57a3951774',
                    code: 3514,
                    message:
                      'Labels are managed by your connected accounting integration and cannot be modified manually',
                  },
                },
                group_limit_exceeded: {
                  summary: 'Label groups limit exceeded',
                  value: {
                    error_id: '69bc3507-cfd6-4e04-bd79-2d57a3951774',
                    code: 3591,
                    message: 'Maximum of 5 label groups per business reached',
                  },
                },
              },
            },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Accounting', 'Labels'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateLabelGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/label-groups/:group_id',
    describeRoute({
      summary: 'Retrieve label group details',
      operationId: 'getLabelGroup',
      description:
        'Get the details of a specific label group based on the label group ID.\n\nThe details include the label group name, as well as when the label group was added to your settings, and when it was last updated.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Read | `labels:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      responses: {
        '200': {
          description: 'Label group details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelGroupResponseSchema)),
              example: {
                id: '09ad1ad3-a1c0-4c09-b8f8-24b439e72690',
                name: 'Department',
                created_at: '2026-03-11T10:33:51.121090Z',
                updated_at: '2026-03-11T10:33:51.121090Z',
              },
            },
          },
        },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                bad_param_format: {
                  summary: 'Incorrect path parameter format',
                  value: {
                    error_id: 'f70973ea-c939-41f8-a106-1656ab5fae2f',
                    code: 2101,
                    message: "Path parameter 'id' must be a valid UUID",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the label group that you're trying to retrieve cannot be found.\nThis can happen, for example, when the label group has been deleted, or the provided label group ID is incorrect.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: 'cbb15721-5f51-4588-a959-7494bb7ba827',
                code: 3006,
                message: 'Label group with id 8945879d-6854-4e10-88d6-ce92c5f010ac not found',
              },
            },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Accounting', 'Labels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/label-groups/:group_id',
    describeRoute({
      summary: 'Delete a label group',
      operationId: 'deleteLabelGroup',
      description:
        "Delete a specific label group, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings).\n:::\n\nOnce the label group is deleted, it will not be returned by the API or in the Revolut Business app, and:\n- You will not be able to apply labels from the group to new financial records (e.g. expenses). \n- Existing records that have not been completed and that contain labels from this group will be marked as invalid, and you'll need to update them to use different labels.\n- Completed records will not be affected by the change. \n\nA successful response does not get any content in return.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      responses: {
        '204': { description: 'Label group deleted' },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                bad_param_format: {
                  summary: 'Incorrect path parameter format',
                  value: {
                    error_id: 'f70973ea-c939-41f8-a106-1656ab5fae2f',
                    code: 2101,
                    message: "Path parameter 'id' must be a valid UUID",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the label group that you're trying to delete cannot be found.\nThis can happen, for example, when the label group doesn't exist, or the provided label group ID is incorrect.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: 'ca73d8a4-a5cb-4f03-9a95-4d53aa1731b0',
                code: 3006,
                message: 'Label group with id be6c9d90-df25-458a-b559-be61896c94b8 not found',
              },
            },
          },
        },
        '422': {
          description:
            "Unprocessable entity - label group cannot be deleted due to business rules \n\nReturned, for example, when you have an accounting software integration connected to your Revolut Business account, and label groups are managed by that integration.\n\nThe request is well-formed and the server understands it, but the operation cannot be performed because the resource state doesn't permit it.\nRetrying the same request won't succeed.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                cannot_delete_externally_managed_resource: {
                  summary: 'Labels and label groups are managed by integration, cannot be deleted',
                  value: {
                    error_id: 'e950c41e-cfd6-4e04-bd79-2d57a3951774',
                    code: 3514,
                    message:
                      'Labels are managed by your connected accounting integration and cannot be modified manually',
                  },
                },
              },
            },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Accounting', 'Labels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/label-groups/:group_id',
    describeRoute({
      summary: 'Update label group settings',
      operationId: 'updateLabelGroup',
      description:
        'Update the name for a specific label group, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      responses: {
        '204': { description: 'Label group updated' },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                param_required: {
                  summary: 'Body is empty',
                  value: {
                    error_id: 'f1059c4b-4278-45d3-a17f-bd433ab33c15',
                    code: 2101,
                    message: 'Request body must not be empty',
                  },
                },
                bad_param_format: {
                  summary: 'Incorrect parameter format',
                  value: {
                    error_id: 'f70973ea-c939-41f8-a106-1656ab5fae2f',
                    code: 2101,
                    message: "Path parameter 'id' must be a valid UUID",
                  },
                },
                invalid_json: {
                  summary: 'Invalid JSON',
                  value: {
                    error_id: '36f3cec5-b4b9-431f-9c28-afd3899bc64f',
                    code: 2101,
                    message: 'Request body is not valid JSON',
                  },
                },
                param_value_too_short: {
                  summary: 'Parameter value too short',
                  value: {
                    error_id: '32fd0697-2f3f-4308-b25d-c9230f99c589',
                    code: 2101,
                    message: "'name' must be at least 1 character",
                  },
                },
                param_value_too_long: {
                  summary: 'Parameter value too long',
                  value: {
                    error_id: 'd8d919b5-d667-4058-9bb3-17b6f7bcd6c8',
                    code: 2101,
                    message: "'name' must be at most 20 characters",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the label group that you're trying to update cannot be found.\nThis can happen, for example, when the label group doesn't exist, or the provided label group ID is incorrect.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: 'ca73d8a4-a5cb-4f03-9a95-4d53aa1731b0',
                code: 3006,
                message: 'Label group with id be6c9d90-df25-458a-b559-be61896c94b8 not found',
              },
            },
          },
        },
        '409': {
          description:
            'Conflict\n\nRequest conflicts with the current state of the resource.\nReturned, for example, when a label group with the provided name already exists.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: '8c08b656-4e57-4768-ab6e-f281da25aa2b',
                code: 3506,
                message: "Label group with name 'My Unique Label Group' already exists",
              },
            },
          },
        },
        '422': {
          description:
            "Unprocessable entity - label group cannot be updated due to business rules \n\nReturned, for example, when you have an accounting software integration connected to your Revolut Business account, and label groups are managed by that integration.\n\nThe request is well-formed and the server understands it, but the operation cannot be performed because the resource state doesn't permit it.\nRetrying the same request won't succeed.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                cannot_update_externally_managed_resource: {
                  summary: 'Labels and label groups are managed by integration, cannot be updated',
                  value: {
                    error_id: 'e950c41e-cfd6-4e04-bd79-2d57a3951774',
                    code: 3514,
                    message:
                      'Labels are managed by your connected accounting integration and cannot be modified manually',
                  },
                },
                state_mismatch: {
                  summary: 'Label group is no longer available',
                  value: {
                    error_id: 'f1059c4b-4278-45d3-a17f-bd433ab33c15',
                    code: 3100,
                    message: 'Invalid request',
                  },
                },
              },
            },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Accounting', 'Labels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateLabelGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/label-groups/:group_id/labels',
    describeRoute({
      summary: 'Retrieve a list of labels from a label group',
      operationId: 'getLabels',
      description:
        "Get labels from a specific label group based on the provided query criteria.\n\n:::note\nThe API returns a maximum of 500 labels per request. \nThe default page size is 100.\n:::\n\nThe labels are sorted by the `created_at` date in reverse chronological order, and they're **paginated**.\nThe page size, that is, the maximum number of labels returned per page is specified by the `limit` parameter. \n- If the number of results exceeds the page size, the response also returns a cursor for the next page under `next_page_token`.        \n  To get the next page of results, make a new request using that `next_page_token` value in `page_token`.\n- If the number of results is smaller than the page size, `next_page_token` is not returned.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Read | `labels:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      responses: {
        '200': {
          description: 'List of labels',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_page_token: Schema.optionalKey(PageTokenSchema),
                    labels: Schema.Array(LabelResponseSchema).annotate({
                      description: 'List of labels in the specified group',
                    }),
                  }),
                ),
              ),
              examples: {
                results_with_next_page: {
                  summary: 'Results exceed page size (when limit=5) & next page available',
                  value: {
                    next_page_token:
                      'MjAyNi0wMS0wMVQwOToxMzoxNS40MDZaN2RhNTFjZGY0LTZiYjctNDRkNi04OWU1LTc2OWEzZGYxZDc5ZA',
                    labels: [
                      {
                        id: 'f0e1d2c3-b4a5-4678-9012-3456789abcde',
                        name: 'Consultants',
                        created_at: '2026-03-19T07:15:00.000000Z',
                        updated_at: '2026-03-19T08:45:22.111444Z',
                      },
                      {
                        id: 'f09ad1ad-a1c0-4c09-b8f8-24b439e72690',
                        name: 'IT & Tech Support',
                        created_at: '2026-03-11T10:33:51.121090Z',
                        updated_at: '2026-03-11T10:33:51.121090Z',
                      },
                      {
                        id: 'a1b2c3d4-e5f6-4a5b-bc6d-7e8f9a0b1c2d',
                        name: 'HR & Facility',
                        created_at: '2026-02-01T08:00:00.000000Z',
                        updated_at: '2026-02-01T08:00:00.000000Z',
                      },
                      {
                        id: 'c3b2a1d0-e9f8-47a6-9d8c-7b6a5f4e3d2c',
                        name: 'Finance & Legal',
                        created_at: '2026-01-22T09:10:15.555000Z',
                        updated_at: '2026-01-23T11:00:45.123456Z',
                      },
                      {
                        id: 'd9e8f7a6-b5c4-4321-8765-43210fedcba9',
                        name: 'Sales & Marketing',
                        created_at: '2026-01-20T14:20:00.000000Z',
                        updated_at: '2026-01-20T14:20:00.000000Z',
                      },
                    ],
                  },
                },
                results_single_page: {
                  summary: 'Results fit within page size, no more pages available',
                  value: {
                    labels: [
                      {
                        id: 'f0e1d2c3-b4a5-4678-9012-3456789abcde',
                        name: 'Consultants',
                        created_at: '2026-03-19T07:15:00.000000Z',
                        updated_at: '2026-03-19T08:45:22.111444Z',
                      },
                      {
                        id: 'f09ad1ad-a1c0-4c09-b8f8-24b439e72690',
                        name: 'IT & Tech Support',
                        created_at: '2026-03-11T10:33:51.121090Z',
                        updated_at: '2026-03-11T10:33:51.121090Z',
                      },
                      {
                        id: 'a1b2c3d4-e5f6-4a5b-bc6d-7e8f9a0b1c2d',
                        name: 'HR & Facility',
                        created_at: '2026-02-01T08:00:00.000000Z',
                        updated_at: '2026-02-01T08:00:00.000000Z',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                bad_param_type: {
                  summary: 'Incorrect query parameter type',
                  value: {
                    error_id: '29146977-8042-446f-b362-af224b14c830',
                    code: 2101,
                    message: "Query parameter 'limit' must be an integer",
                  },
                },
                param_value_too_low: {
                  summary: 'Query parameter value too low',
                  value: {
                    error_id: 'b5a51cd1-9d0f-4074-adae-675e2921d71c',
                    code: 2101,
                    message: "Query parameter 'limit' must be at least 1",
                  },
                },
                param_value_too_high: {
                  summary: 'Query parameter value too high',
                  value: {
                    error_id: 'fa12f45e-4633-4f78-8d40-42dadc380511',
                    code: 2101,
                    message: "Query parameter 'limit' must be at most 500",
                  },
                },
                multiple_values_not_allowed: {
                  summary: 'Multiple values provided for a single-value query parameter',
                  value: {
                    error_id: 'c4da2d3c-1cd8-4bbc-ac43-233575e471b7',
                    code: 2101,
                    message: "Query parameter 'limit' must have a single value",
                  },
                },
                param_cannot_be_empty: {
                  summary: 'Query parameter provided without a value',
                  value: {
                    error_id: 'fa12f45e-0ebf-4f7c-88e0-3673c665f135',
                    code: 2101,
                    message: "Query parameter 'limit' must not be empty",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Accounting', 'Labels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [10] }),
          page_token: Schema.optionalKey(PageTokenSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/label-groups/:group_id/labels',
    describeRoute({
      summary: 'Create a new label',
      operationId: 'createLabel',
      description:
        'Add a new label to a label group. \n\n:::note\nThis operation is not supported for [externally managed labels](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings).\n:::\n\nThe labels are used for accounting and can be applied to your financial records, such as expenses.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      responses: {
        '201': ResourceCreatedResponseResponse,
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                param_required: {
                  summary: 'Required parameter is missing',
                  value: {
                    error_id: 'fa12f45e-0ebf-4f7c-88e0-ebb7a1441a18',
                    code: 2101,
                    message: "'name' is required",
                  },
                },
                bad_param_type: {
                  summary: 'Incorrect parameter type',
                  value: {
                    error_id: '29146977-8042-446f-b362-675e2921d71c',
                    code: 2101,
                    message: "'name' must be a string",
                  },
                },
                invalid_json: {
                  summary: 'Invalid JSON',
                  value: {
                    error_id: 'df7b76b2-1313-42f0-8c0b-3673c665f135',
                    code: 2101,
                    message: 'Request body is not valid JSON',
                  },
                },
                param_value_too_short: {
                  summary: 'Parameter value too short',
                  value: {
                    error_id: '7acc6073-5290-45f8-8956-c79d487ef1e5',
                    code: 2101,
                    message: "'name' must be at least 1 character",
                  },
                },
                param_value_too_long: {
                  summary: 'Parameter value too long',
                  value: {
                    error_id: 'c4da2d3c-1cd8-4bbc-ac43-233575e471b7',
                    code: 2101,
                    message: "'name' must be at most 100 characters",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': {
          description:
            'Conflict\n\nRequest conflicts with the current state of the resource.\nReturned, for example, when a label with the provided name already exists.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: '8c08b656-4e57-4768-ab6e-f281da25aa2b',
                code: 3506,
                message: "Label with name 'My Unique Label' already exists",
              },
            },
          },
        },
        '422': {
          description:
            "Unprocessable entity - label cannot be created due to business rules \n\nReturned, for example, when you have an accounting software integration connected to your Revolut Business account, and labels are managed by that integration.\n\nThe request is well-formed and the server understands it, but the operation cannot be performed because the resource state doesn't permit it.\nRetrying the same request won't succeed.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                cannot_modify_externally_managed_resource: {
                  summary:
                    'Labels and label groups are managed by integration, cannot be created manually',
                  value: {
                    error_id: 'e950c41e-cfd6-4e04-bd79-2d57a3951774',
                    code: 3514,
                    message:
                      'Labels are managed by your connected accounting integration and cannot be modified manually',
                  },
                },
              },
            },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Accounting', 'Labels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateLabelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/label-groups/:group_id/labels/:label_id',
    describeRoute({
      summary: 'Delete a label',
      operationId: 'deleteLabel',
      description:
        "Delete a specific label, based on the IDs of the label and its label group.\n\n:::note\nThis operation is not supported for [externally managed labels](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings).\n:::\n\nOnce the label is deleted, it will not be returned by the API or in the Revolut Business app, and:\n- You will not be able to apply it to new financial records (e.g. expenses). \n- Existing records with this label that have not been completed will be marked as invalid, and you'll need to update them to use a different label.\n- Completed records will not be affected by the change. \n\nA successful response does not get any content in return.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      responses: {
        '204': { description: 'Label deleted' },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                bad_param_format: {
                  summary: 'Incorrect path parameter format',
                  value: {
                    error_id: 'f70973ea-c939-41f8-a106-1656ab5fae2f',
                    code: 2101,
                    message: "Path parameter 'id' must be a valid UUID",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the label that you're trying to delete cannot be found.\nThis can happen, for example, when the label doesn't exist, or the provided label ID is incorrect.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: 'ca73d8a4-a5cb-4f03-9a95-4d53aa1731b0',
                code: 3006,
                message: 'Label with id be6c9d90-df25-458a-b559-be61896c94b8 not found',
              },
            },
          },
        },
        '422': {
          description:
            "Unprocessable entity - label cannot be deleted due to business rules \n\nReturned, for example, when you have an accounting software integration connected to your Revolut Business account, and labels are managed by that integration.\n\nThe request is well-formed and the server understands it, but the operation cannot be performed because the resource state doesn't permit it.\nRetrying the same request won't succeed.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                cannot_delete_externally_managed_resource: {
                  summary: 'Labels and label groups are managed by integration, cannot be deleted',
                  value: {
                    error_id: 'e950c41e-cfd6-4e04-bd79-2d57a3951774',
                    code: 3514,
                    message:
                      'Labels are managed by your connected accounting integration and cannot be modified manually',
                  },
                },
              },
            },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Accounting', 'Labels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
          label_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['33279b4f-97ac-4a6f-8932-c6a3b0974060'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/label-groups/:group_id/labels/:label_id',
    describeRoute({
      summary: 'Update a label',
      operationId: 'updateLabel',
      description:
        'Update the name for a specific label, based on the IDs of the label and its label group.\n\n:::note\nThis operation is not supported for [externally managed labels]/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups(#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      responses: {
        '204': { description: 'Label updated' },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when a required parameter is missing or malformatted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                param_required: {
                  summary: 'Body is empty',
                  value: {
                    error_id: 'f1059c4b-4278-45d3-a17f-bd433ab33c15',
                    code: 2101,
                    message: 'Request body must not be empty',
                  },
                },
                bad_param_format: {
                  summary: 'Incorrect parameter format',
                  value: {
                    error_id: 'f70973ea-c939-41f8-a106-1656ab5fae2f',
                    code: 2101,
                    message: "Path parameter 'id' must be a valid UUID",
                  },
                },
                invalid_json: {
                  summary: 'Invalid JSON',
                  value: {
                    error_id: '36f3cec5-b4b9-431f-9c28-afd3899bc64f',
                    code: 2101,
                    message: 'Request body is not valid JSON',
                  },
                },
                param_value_too_short: {
                  summary: 'Parameter value too short',
                  value: {
                    error_id: '32fd0697-2f3f-4308-b25d-c9230f99c589',
                    code: 2101,
                    message: "'name' must be at least 1 character",
                  },
                },
                param_value_too_long: {
                  summary: 'Parameter value too long',
                  value: {
                    error_id: 'd8d919b5-d667-4058-9bb3-17b6f7bcd6c8',
                    code: 2101,
                    message: "'name' must be at most 100 characters",
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the label that you're trying to update cannot be found.\nThis can happen, for example, when the label or corresponding label group doesn't exist, or the provided ID is incorrect.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: 'ca73d8a4-a5cb-4f03-9a95-4d53aa1731b0',
                code: 3006,
                message: 'Label with id be6c9d90-df25-458a-b559-be61896c94b8 not found',
              },
            },
          },
        },
        '409': {
          description:
            'Conflict\n\nRequest conflicts with the current state of the resource.\nReturned, for example, when a label with the provided name already exists.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              example: {
                error_id: '8c08b656-4e57-4768-ab6e-f281da25aa2b',
                code: 3506,
                message: "Label with name 'My Unique Label' already exists",
              },
            },
          },
        },
        '422': {
          description:
            "Unprocessable entity - label cannot be updated due to business rules \n\nReturned, for example, when you have an accounting software integration connected to your Revolut Business account, and labels are managed by that integration.\n\nThe request is well-formed and the server understands it, but the operation cannot be performed because the resource state doesn't permit it.\nRetrying the same request won't succeed.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                cannot_update_externally_managed_resource: {
                  summary: 'Labels and label groups are managed by integration, cannot be updated',
                  value: {
                    error_id: 'e950c41e-cfd6-4e04-bd79-2d57a3951774',
                    code: 3514,
                    message:
                      'Labels are managed by your connected accounting integration and cannot be modified manually',
                  },
                },
                state_mismatch: {
                  summary: 'Label is no longer available',
                  value: {
                    error_id: 'f1059c4b-4278-45d3-a17f-bd433ab33c15',
                    code: 3100,
                    message: 'Invalid request',
                  },
                },
              },
            },
          },
        },
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorWithIdSchema)) },
          },
        },
      },
      tags: ['Accounting', 'Labels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
          label_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['33279b4f-97ac-4a6f-8932-c6a3b0974060'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateLabelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
