import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BadRequestResponseSchema,
  DeleteWorkflowErrorSchema,
  DeleteWorkflowSuccessSchema,
  GetWorkflowResponseSchema,
  GetWorkflowSetupResponseSchema,
  GetWorkflowsResponseSchema,
  LinkageSchema,
  TaskSchema,
  TasksResponseSchema,
  UsagesResponseSchema,
  ValidationErrorsSchema,
  WorkflowSchema,
  WorkflowErrorSchema,
  WorkflowInstanceSchema,
} from '../components'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    describeRoute({
      description: 'Retrieves a list of workflows available in your Zuora tenant.      \n',
      operationId: 'GET_Workflows',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        calloutTrigger: true,
                        createdAt: '2019-05-31T14:52:38.171Z',
                        description: '',
                        id: 48,
                        interval: null,
                        name: 'New test workflow',
                        ondemandTrigger: true,
                        scheduledTrigger: false,
                        timezone: null,
                        type: 'Workflow::Setup',
                        updatedAt: '2019-06-03T21:02:26.694Z',
                      },
                    ],
                    pagination: {
                      next_page: 'https://rest.zuora.com/workflows?page=2&page_length=1',
                      page: 1,
                      page_length: 1,
                    },
                  },
                },
              },
            },
            'application/json; charset=utf-8': { schema: resolver(GetWorkflowsResponseSchema) },
          },
          description: 'OK',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
      },
      summary: 'List workflows',
      tags: ['Workflows'],
    }),
    validator(
      'query',
      v.object({
        callout_trigger: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        interval: v.optional(v.string()),
        name: v.optional(v.string()),
        ondemand_trigger: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        scheduled_trigger: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_length: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/import',
    describeRoute({
      description:
        'Creates a copy of a workflow using the exported JSON document of the original workflow.',
      operationId: 'POST_WorkflowImport',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    calloutTrigger: true,
                    createdAt: '2019-10-03T14:14:39.139Z',
                    description: '',
                    id: 403,
                    interval: null,
                    name: 'Call Echo',
                    ondemandTrigger: true,
                    scheduledTrigger: false,
                    timezone: null,
                    type: 'Workflow::Setup',
                    updatedAt: '2019-10-03T14:14:39.139Z',
                  },
                },
              },
            },
            'application/json; charset=utf-8': { schema: resolver(WorkflowSchema) },
          },
          description: 'OK',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
      },
      summary: 'Import a workflow',
      tags: ['Workflows'],
    }),
    validator(
      'header',
      v.partial(v.object({ 'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/metrics.json',
    describeRoute({
      description: 'Gets workflow task usage sorted by day within a specified time frame.\n',
      operationId: 'GET_WorkflowsUsages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    metrics: [
                      { date: '2019-01-16', values: { taskCount: 1417 } },
                      { date: '2019-08-02', values: { taskCount: 24 } },
                      { date: '2019-05-23', values: { taskCount: 2 } },
                    ],
                  },
                },
              },
            },
            'application/json; charset=utf-8': { schema: resolver(UsagesResponseSchema) },
          },
          description: 'OK',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
      },
      summary: 'Retrieve workflow task usage',
      tags: ['Workflows'],
    }),
    validator(
      'query',
      v.object({
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        metrics: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/tasks',
    describeRoute({
      description: 'Retrieves a list of workflow tasks available in your Zuora tenant.\n',
      operationId: 'GET_WorkflowsTasks',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        action_type: 'If',
                        call_type: 'SOAP',
                        data: {
                          Callout: {
                            RequestBody: {
                              queryString:
                                "Select Id From Contact Where LastName = 'Drew' AND FirstName = 'Nancy' AND  WorkEmail = 'nancy@xyz.com'",
                            },
                            RequestHeaders: { 'Content-Type': 'application/json' },
                            ResponseBody: { message: 'An unexpected error occurred\n' },
                            ResponseCode: 500,
                            ResponseHeaders: {
                              'cache-control': ['max-age=0, no-cache, no-store'],
                              connection: ['close'],
                              'content-type': ['text/plain; charset=UTF-8'],
                              date: ['Thu, 19 Sep 2019 12:35:43 GMT'],
                              expires: ['Thu, 19 Sep 2019 12:35:43 GMT'],
                              pragma: ['no-cache'],
                              server: ['kong/0.9.9'],
                              'x-n': ['S'],
                            },
                            URL: 'https://rest.apisandbox.zuora.com/v1/action/query',
                          },
                          Files: {
                            'XML_52881.xml': {
                              name: 'JSONData_xslt.xml',
                              object_class: 'Workflow',
                              size: 0.011725425720214844,
                            },
                          },
                          Tasks: {
                            Previous: {
                              ErrorClass: 'WorkflowError::Callout',
                              ErrorReason: 'Callout response was 500 after 1 tries.',
                              Id: 2770,
                              Status: 'Error',
                            },
                          },
                          Workflow: {
                            ExecutionDate: '2019-09-19',
                            ExecutionDateTime: '2019-09-19T12:35:37',
                            LastRunDate: '2019-09-19',
                            LastRunDateTime: '2019-09-19T12:34:41',
                            WorkflowRunUser: 'test-user',
                          },
                        },
                        end_time: '2019-09-19T12:35:43.942Z',
                        error: null,
                        error_class: null,
                        error_details: null,
                        id: 2771,
                        instance: true,
                        name: 'If',
                        object: null,
                        object_id: null,
                        original_task_id: 2582,
                        original_workflow_id: 416,
                        parameters: {
                          if_clause: '{% if 0 > 1 %}\r\nTrue\r\n{% else %}\r\nFalse\r\n{% endif %}',
                          strict_variables: 'true',
                        },
                        start_time: '2019-09-19T12:35:43.857Z',
                        status: 'Success',
                        tags: [],
                        workflow_id: 476,
                      },
                    ],
                    pagination: {
                      next_page: 'https://rest.zuora.com/workflows/tasks?page=2&page_length=1',
                      page: 1,
                      page_length: 1,
                    },
                  },
                },
              },
            },
            'application/json; charset=utf-8': { schema: resolver(TasksResponseSchema) },
          },
          description: 'OK',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
      },
      summary: 'List workflow tasks',
      tags: ['Workflows'],
    }),
    validator(
      'query',
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        instance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        action_type: v.optional(v.string()),
        object: v.optional(v.string()),
        object_id: v.optional(v.string()),
        call_type: v.optional(v.string()),
        workflow_id: v.optional(v.string()),
        tags: v.optional(v.string()),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_length: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workflows/tasks/batch_update',
    describeRoute({
      description: 'Updates a group of workflow tasks.\n',
      operationId: 'PUT_WorkflowsTasksUpdate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        action_type: 'If',
                        call_type: 'SOAP',
                        data: {
                          Callout: {
                            RequestBody: {
                              queryString:
                                "Select Id From Contact Where LastName = 'Drew' AND FirstName = 'Nancy' AND  WorkEmail = 'nancy@xyz.com'",
                            },
                            RequestHeaders: { 'Content-Type': 'application/json' },
                            ResponseBody: { message: 'An unexpected error occurred\n' },
                            ResponseCode: 500,
                            ResponseHeaders: {
                              'cache-control': ['max-age=0, no-cache, no-store'],
                              connection: ['close'],
                              'content-type': ['text/plain; charset=UTF-8'],
                              date: ['Thu, 19 Sep 2019 12:35:43 GMT'],
                              expires: ['Thu, 19 Sep 2019 12:35:43 GMT'],
                              pragma: ['no-cache'],
                              server: ['kong/0.9.9'],
                              'x-n': ['S'],
                            },
                            URL: 'https://rest.apisandbox.zuora.com/v1/action/query',
                          },
                          Files: {
                            'XML_52881.xml': {
                              name: 'JSONData_xslt.xml',
                              object_class: 'Workflow',
                              size: 0.011725425720214844,
                            },
                          },
                          Tasks: {
                            Previous: {
                              ErrorClass: 'WorkflowError::Callout',
                              ErrorReason: 'Callout response was 500 after 1 tries.',
                              Id: 2770,
                              Status: 'Error',
                            },
                          },
                          Workflow: {
                            ExecutionDate: '2019-09-19',
                            ExecutionDateTime: '2019-09-19T12:35:37',
                            LastRunDate: '2019-09-19',
                            LastRunDateTime: '2019-09-19T12:34:41',
                            WorkflowRunUser: 'test-user',
                          },
                        },
                        end_time: '2019-09-19T12:35:43.942Z',
                        error: null,
                        error_class: null,
                        error_details: null,
                        id: 2771,
                        instance: true,
                        name: 'If',
                        object: null,
                        object_id: null,
                        original_task_id: 2582,
                        original_workflow_id: 416,
                        parameters: {
                          if_clause: '{% if 0 > 1 %}\r\nTrue\r\n{% else %}\r\nFalse\r\n{% endif %}',
                          strict_variables: 'true',
                        },
                        start_time: '2019-09-19T12:35:43.857Z',
                        status: 'Success',
                        tags: [],
                        workflow_id: 476,
                      },
                    ],
                    pagination: { page: null, page_length: null },
                  },
                },
              },
            },
            'application/json; charset=utf-8': { schema: resolver(TasksResponseSchema) },
          },
          description: 'OK',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { code: 'Task', status: 400, title: 'Data not present or not in array.' },
                    ],
                  },
                },
              },
            },
            'application/json; charset=utf-8': { schema: resolver(BadRequestResponseSchema) },
          },
          description:
            'Bad Request for one of the following reasons:\n* Data is missing\n* Data is empty or not an array\n* Data has more than 50 tasks\n',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [{ code: 'Task', status: 404, title: 'Missing ids for tasks.' }],
                  },
                },
              },
            },
            'application/json; charset=utf-8': { schema: resolver(BadRequestResponseSchema) },
          },
          description: 'One or more tasks are missing the required `id` field',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
      },
      summary: 'Update workflow tasks',
      tags: ['Workflows'],
    }),
    validator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/tasks/:task_id',
    describeRoute({
      description: 'Retrieves a specific workflow task by its ID.\n',
      operationId: 'GET_WorkflowsTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    action_type: 'If',
                    call_type: 'SOAP',
                    data: {
                      Callout: {
                        RequestBody: {
                          queryString:
                            "Select Id From Contact Where LastName = 'Drew' AND FirstName = 'Nancy' AND  WorkEmail = 'nancy@xyz.com'",
                        },
                        RequestHeaders: { 'Content-Type': 'application/json' },
                        ResponseBody: { message: 'An unexpected error occurred\n' },
                        ResponseCode: 500,
                        ResponseHeaders: {
                          'cache-control': ['max-age=0, no-cache, no-store'],
                          connection: ['close'],
                          'content-type': ['text/plain; charset=UTF-8'],
                          date: ['Thu, 19 Sep 2019 12:35:43 GMT'],
                          expires: ['Thu, 19 Sep 2019 12:35:43 GMT'],
                          pragma: ['no-cache'],
                          server: ['kong/0.9.9'],
                          'x-n': ['S'],
                        },
                        URL: 'https://rest.apisandbox.zuora.com/v1/action/query',
                      },
                      Files: {
                        'XML_52881.xml': {
                          name: 'JSONData_xslt.xml',
                          object_class: 'Workflow',
                          size: 0.011725425720214844,
                        },
                      },
                      Tasks: {
                        Previous: {
                          ErrorClass: 'WorkflowError::Callout',
                          ErrorReason: 'Callout response was 500 after 1 tries.',
                          Id: 2770,
                          Status: 'Error',
                        },
                      },
                      Workflow: {
                        ExecutionDate: '2019-09-19',
                        ExecutionDateTime: '2019-09-19T12:35:37',
                        LastRunDate: '2019-09-19',
                        LastRunDateTime: '2019-09-19T12:34:41',
                        WorkflowRunUser: 'test-user',
                      },
                    },
                    end_time: '2019-09-19T12:35:43.942Z',
                    error: null,
                    error_class: null,
                    error_details: null,
                    id: 2771,
                    instance: true,
                    name: 'If',
                    object: null,
                    object_id: null,
                    original_task_id: 2582,
                    original_workflow_id: 416,
                    parameters: {
                      if_clause: '{% if 0 > 1 %}\r\nTrue\r\n{% else %}\r\nFalse\r\n{% endif %}',
                      strict_variables: 'true',
                    },
                    start_time: '2019-09-19T12:35:43.857Z',
                    status: 'Success',
                    tags: [],
                    workflow_id: 476,
                  },
                },
              },
            },
            'application/json; charset=utf-8': { schema: resolver(TaskSchema) },
          },
          description: 'OK',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
      },
      summary: 'Retrieve a workflow task',
      tags: ['Workflows'],
    }),
    validator('param', v.object({ task_id: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/tasks/:task_id/rerun',
    describeRoute({
      description: 'Reruns a specific workflow task by its ID.\n',
      operationId: 'POST_WorkflowsTaskRerun',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    action_type: 'If',
                    call_type: 'SOAP',
                    data: {
                      Callout: {
                        RequestBody: {
                          queryString:
                            "Select Id From Contact Where LastName = 'Drew' AND FirstName = 'Nancy' AND  WorkEmail = 'nancy@xyz.com'",
                        },
                        RequestHeaders: { 'Content-Type': 'application/json' },
                        ResponseBody: { message: 'An unexpected error occurred\n' },
                        ResponseCode: 500,
                        ResponseHeaders: {
                          'cache-control': ['max-age=0, no-cache, no-store'],
                          connection: ['close'],
                          'content-type': ['text/plain; charset=UTF-8'],
                          date: ['Thu, 19 Sep 2019 12:35:43 GMT'],
                          expires: ['Thu, 19 Sep 2019 12:35:43 GMT'],
                          pragma: ['no-cache'],
                          server: ['kong/0.9.9'],
                          'x-n': ['S'],
                        },
                        URL: 'https://rest.apisandbox.zuora.com/v1/action/query',
                      },
                      Files: {
                        'XML_52881.xml': {
                          name: 'JSONData_xslt.xml',
                          object_class: 'Workflow',
                          size: 0.011725425720214844,
                        },
                      },
                      Tasks: {
                        Previous: {
                          ErrorClass: 'WorkflowError::Callout',
                          ErrorReason: 'Callout response was 500 after 1 tries.',
                          Id: 2770,
                          Status: 'Error',
                        },
                      },
                      Workflow: {
                        ExecutionDate: '2019-09-19',
                        ExecutionDateTime: '2019-09-19T12:35:37',
                        LastRunDate: '2019-09-19',
                        LastRunDateTime: '2019-09-19T12:34:41',
                        WorkflowRunUser: 'test-user',
                      },
                    },
                    end_time: '2019-09-19T12:35:43.942Z',
                    error: null,
                    error_class: null,
                    error_details: null,
                    id: 2771,
                    instance: true,
                    name: 'If',
                    object: null,
                    object_id: null,
                    original_task_id: 2582,
                    original_workflow_id: 416,
                    parameters: {
                      if_clause: '{% if 0 > 1 %}\r\nTrue\r\n{% else %}\r\nFalse\r\n{% endif %}',
                      strict_variables: 'true',
                    },
                    start_time: '2019-09-19T12:35:43.857Z',
                    status: 'Success',
                    tags: [],
                    workflow_id: 476,
                  },
                },
              },
            },
            'application/json; charset=utf-8': { schema: resolver(TaskSchema) },
          },
          description: 'OK',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
      },
      summary: 'Rerun a workflow task',
      tags: ['Workflows'],
    }),
    validator('param', v.object({ task_id: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflow_id',
    describeRoute({
      description: 'Retrieves information about a specific workflow by its ID.\n',
      operationId: 'GET_Workflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    cpuTime: '19:01:04',
                    createdAt: '2019-09-10 19:32:21 UTC',
                    finishedAt: '2019-09-10 19:33:34 UTC',
                    id: 19063,
                    messages: { success: { 'No Message': [84067, 84066, 84065, 84064] } },
                    name: 'WF-19027-00000032',
                    originalWorkflowId: 19027,
                    runTime: 64.513026,
                    status: 'Finished',
                    tasks: {
                      error: 0,
                      pending: 0,
                      processing: 0,
                      queued: 0,
                      stopped: 0,
                      success: 4,
                      total: 4,
                    },
                    type: 'Workflow::Instance',
                    updatedAt: '2019-09-10 19:33:34 UTC',
                  },
                },
              },
            },
            'application/json; charset=utf-8': { schema: resolver(GetWorkflowResponseSchema) },
          },
          description: '',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
      },
      summary: 'Retrieve a workflow',
      tags: ['Workflows'],
    }),
    validator('param', v.object({ workflow_id: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflow_id',
    describeRoute({
      description: 'Deletes a specific workflow by its ID.\n',
      operationId: 'DELETE_Workflow',
      responses: {
        '200': {
          content: {
            'application/json': { examples: { response: { value: { id: 19080, success: true } } } },
            'application/json; charset=utf-8': { schema: resolver(DeleteWorkflowSuccessSchema) },
          },
          description: '',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      'Invalid ID / Multiple objects returned - SchemaId: 2 InstanceId: 2 ObjectId: 19080',
                    ],
                  },
                },
              },
            },
            'application/json; charset=utf-8': { schema: resolver(DeleteWorkflowErrorSchema) },
          },
          description: 'The workflow for the given id does not exist',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
      },
      summary: 'Delete a workflow',
      tags: ['Workflows'],
    }),
    validator('param', v.object({ workflow_id: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflow_id',
    describeRoute({
      description:
        'Updates the definition of a specific workflow by its ID, which allows you to [configure the settings of a workflow](https://knowledgecenter.zuora.com/CE_Workflow/Using_Workflow/B_Configure_a_Workflow) via API.\n',
      operationId: 'PATCH_UpdateWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    calloutTrigger: true,
                    createdAt: '2021-03-24T19:52:37.254Z',
                    description: 'This is my special workflow! It bills everybody',
                    id: 2,
                    interval: '0 0 /1 /1 * *',
                    name: 'Bill Customers',
                    ondemandTrigger: true,
                    priority: 'Low',
                    scheduledTrigger: true,
                    status: 'Inactive',
                    timezone: 'Eastern Time (US & Canada)',
                    type: 'Workflow::Setup',
                    updatedAt: '2021-04-05T18:35:52.781Z',
                  },
                },
              },
            },
            'application/json; charset=utf-8': { schema: resolver(GetWorkflowSetupResponseSchema) },
          },
          description: 'OK',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      'Invalid ID / Multiple objects returned - SchemaId: 2 InstanceId: 2 ObjectId: 19080',
                    ],
                  },
                },
              },
            },
            'application/json; charset=utf-8': { schema: resolver(DeleteWorkflowErrorSchema) },
          },
          description: 'The workflow for the given id does not exist',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    reasons: [
                      {
                        fieldName: 'status',
                        title: 'on is not a valid status. Choose from Active or Inactive',
                      },
                      {
                        fieldName: 'interval',
                        title:
                          'The entered cron interval is not valid, rebuild schedule and submit again.',
                      },
                    ],
                    success: false,
                  },
                },
              },
            },
            'application/json; charset=utf-8': { schema: resolver(ValidationErrorsSchema) },
          },
          description:
            'Bad Request for one of the following reasons:\n* The name or description fields are not strings.\n* The ondemand_trigger, callout_trigger, or scheduled_trigger fields are not booleans.\n* The timezone does not match one of the valid values in [this spread sheet](https://docs.google.com/spreadsheets/d/1skhepi-q5l9LyaMUPZjU_V9gzTphNMqNyV6ST5mygEo/edit?usp=sharing).\n* The priority is not one of High, Medium, or Low.\n* The status is not one of Active or Inactive.\n* The scheduled_trigger is set to true but a valid timezone and interval were not passed.\n',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
      },
      summary: 'Update a workflow definition',
      tags: ['Workflows'],
    }),
    validator('param', v.object({ workflow_id: v.string() })),
    validator(
      'header',
      v.object({ 'zuora-entity-ids': v.optional(v.string()), authorization: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflow_id/export',
    describeRoute({
      description:
        'Export a Workflow in a JSON document. This document can be used to create a copy of this workflow.',
      operationId: 'GET_WorkflowExport',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    linkages: [
                      {
                        linkage_type: 'Start',
                        source_task_id: null,
                        source_workflow_id: 286,
                        target_task_id: 849,
                      },
                    ],
                    tasks: [
                      {
                        action_type: 'Callout',
                        assignment: [],
                        call_type: 'SOAP',
                        concurrent_limit: 9999999,
                        css: { left: '470px', top: '160px' },
                        error: null,
                        error_class: null,
                        error_details: null,
                        id: 849,
                        iterate_row_reference: null,
                        name: 'Call Echo',
                        object: null,
                        object_batched_reference: null,
                        object_id: null,
                        original_task_id: null,
                        original_workflow_id: null,
                        parameters: {
                          authorization: { type: 'none' },
                          body_type: 'raw',
                          datas: [{ key: '', value: '' }],
                          headers: [{ key: '', value: '' }],
                          include_response_code: 'true',
                          method: 'GET',
                          raw_body: '',
                          retry_rules: {
                            current_retry_count: '0',
                            retry_count: '0',
                            retry_window: '30',
                          },
                          strict_variables: 'true',
                          url: 'http://scooterlabs.com/echo',
                          validate_response: 'false',
                          validation: { status_codes: ['', '200'], zuora_call: 'false' },
                          validation_scheme: '',
                        },
                        priority: 'Medium',
                        process_id: null,
                        status: null,
                        tags: [''],
                        task_id: null,
                      },
                    ],
                    workflow: {
                      call_type: null,
                      callout_trigger: true,
                      css: { left: '30px', top: '40px' },
                      data: {},
                      delete_ttl: 60,
                      description: '',
                      finished_at: null,
                      id: 286,
                      interval: null,
                      name: 'Call Echo',
                      notifications: {},
                      ondemand_trigger: true,
                      original_workflow_id: null,
                      parameters: {},
                      priority: 'Medium',
                      run_mode: 'automated',
                      scheduled_trigger: false,
                      started_at: null,
                      status: null,
                      sync_trigger: false,
                      task_summary: {},
                      timezone: null,
                      type: 'Workflow::Setup',
                    },
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                v.partial(
                  v.object({
                    linkages: v.array(LinkageSchema),
                    tasks: v.array(TaskSchema),
                    workflow: WorkflowSchema,
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
      },
      summary: 'Export a workflow',
      tags: ['Workflows'],
    }),
    validator(
      'param',
      v.object({
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(v.object({ 'zuora-track-id': v.pipe(v.string(), v.maxCodePoints(64)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/:workflow_id/run',
    describeRoute({
      description:
        'Run a specified workflow. In the request body, you can include parameters that you want to pass to the workflow. For the parameters to be recognized and picked up by tasks in the workflow, you need to define the parameters first. \n\nTo learn about how to define parameters, see [Configure the settings of a workflow](https://knowledgecenter.zuora.com/CE_Workflow/Using_Workflow/B_Configure_a_Workflow).\n',
      operationId: 'POST_Run_Workflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    createdAt: '2019-09-19 18:25:33 UTC',
                    id: 400,
                    name: 'WF-396-00000003',
                    originalWorkflowId: 396,
                    status: 'Queued',
                    type: 'Workflow::Instance',
                    updatedAt: '2019-09-19 18:25:33 UTC',
                  },
                },
              },
            },
            'application/json; charset=utf-8': { schema: resolver(WorkflowInstanceSchema) },
          },
          description: 'OK',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        code: 'invalid',
                        status: 400,
                        title: 'Callout mode is not turned on in this workflow.',
                      },
                    ],
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                v.partial(
                  v.object({
                    errors: v.pipe(
                      v.array(WorkflowErrorSchema),
                      v.description('The list of errors returned from the workflow'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Callout not enabled for the workflow',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
        '406': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        code: 'invalid',
                        status: 406,
                        title:
                          "Required field for Workflow-Message1 does not have a set value. Ensure parameter 'Message' is present.",
                      },
                    ],
                    parameters: { workflow: {} },
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                v.partial(
                  v.object({
                    errors: v.pipe(
                      v.array(WorkflowErrorSchema),
                      v.description('The list of errors returned from the workflow'),
                    ),
                    parameters: v.pipe(
                      v.any(),
                      v.description(
                        'The request body that was originally provided to the run API.',
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The provided body is missing one or more required parameters',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
        '409': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        code: 'invalid',
                        status: 406,
                        title: 'Workflow WF-396-00000002 with Id 399 is an instance/run.',
                      },
                    ],
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                v.partial(
                  v.object({
                    errors: v.pipe(
                      v.array(WorkflowErrorSchema),
                      v.description('The list of errors returned from the workflow'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The provided workflow_id references a workflow instance',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request\nheaders, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
      },
      summary: 'Run a workflow',
      tags: ['Workflows'],
    }),
    validator(
      'param',
      v.object({
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
