import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateDataExportsRequestSchema,
  DataExportSchema,
  ErrorSchema,
  IntercomVersionSchema,
  WorkflowExportSchema,
  UnauthorizedResponse,
} from '../components'

export const exportHandler = new Hono()
  .post(
    '/export/reporting_data/enqueue',
    describeRoute({
      summary: 'Enqueue a new reporting data export job',
      description:
        'For the conversation dataset, from API version 2.16 this export returns all conversations, including those that never received a user reply. Earlier versions return only conversations that received at least one user reply. Other datasets are unaffected.\n\nRequires the `export_reporting_data` OAuth scope.\n',
      tags: ['Reporting Data Export'],
      responses: {
        '200': {
          description: 'Job enqueued successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    job_identifier: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['job1'] }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The status of the job. A newly enqueued job is `pending`.',
                        jsonSchemaExamples: ['pending'],
                      }),
                    ),
                    download_url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Empty until the job is complete.' }),
                    ),
                    download_expires_at: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Empty until the job is complete.' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request (e.g. validation errors)',
          content: {
            'application/json': {
              examples: {
                'No dataset_id': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      { code: 'bad_request', message: "'dataset_id' is a required parameter" },
                    ],
                  },
                },
                'Invalid dataset_id': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      { code: 'bad_request', message: 'imaginary is not a valid dataset_id' },
                    ],
                  },
                },
                'No attribute_ids': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      { code: 'bad_request', message: "'attribute_ids' is a required parameter" },
                    ],
                  },
                },
                'Empty attribute_ids': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'bad_request',
                        message: 'attribute_ids must contain at least one attribute_id',
                      },
                    ],
                  },
                },
                'Non array attribute_ids': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'bad_request',
                        message: "'attribute_ids: not an array' must be of type Array",
                      },
                    ],
                  },
                },
                'Invalid attribute_ids': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'bad_request',
                        message: 'attribute_ids invalid for conversation dataset: non_existent',
                      },
                    ],
                  },
                },
                'Unqualified attribute_ids': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'bad_request',
                        message:
                          "attribute_ids must use qualified_id format (e.g., 'people.Brand' instead of 'Brand'). Use the qualified_id from the get_datasets response. Unqualified ids: conversation_id",
                      },
                    ],
                  },
                },
                'start_time too far in the past': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'bad_request',
                        message: "'start_time' parameter too far in past (more than 2 years)",
                      },
                    ],
                  },
                },
                'end_time before start_time': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [{ code: 'bad_request', message: 'end_time is less than start_time' }],
                  },
                },
                'Unknown parameter': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [{ code: 'bad_request', message: "bad 'unknown_field' parameter" }],
                  },
                },
                'Not available in this API version': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'intercom_version_invalid',
                        message: 'Requested resource is not available in current API version',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '429': {
          description: 'Too many jobs in progress',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'rate_limit_exceeded',
                        message: 'Exceeded rate limit of 5 pending reporting dataset export jobs',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({ jsonSchemaExamples: ['conversation'] }),
          attribute_ids: Schema.Array(Schema.String).annotate({
            description:
              'List of attribute identifiers to include in the export. Requires qualified_id format (e.g., "people.Brand", "standard.conversation_id"). Use the qualified_id returned from the get_datasets response.',
            jsonSchemaExamples: [['standard.conversation_id', 'timestamp.conversation_started_at']],
          }),
          start_time: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                "Start of the export period, as a Unix timestamp in seconds. Must be within your workspace's reporting data retention period, which is 2 years by default (3 years for workspaces with extended retention).",
              jsonSchemaExamples: [1788220800],
            }),
          end_time: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'End of the export period, as a Unix timestamp in seconds. Must not be earlier than start_time and must also be within the retention period.',
              jsonSchemaExamples: [1788307200],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/reporting_data/:job_identifier',
    describeRoute({
      summary: 'Get export job status',
      description: 'Requires the `export_reporting_data` OAuth scope.',
      tags: ['Reporting Data Export'],
      responses: {
        '200': {
          description: 'Job status returned successfully',
          content: {
            'application/json': {
              examples: {
                'With pending status': {
                  value: {
                    job_identifier: 'job1',
                    status: 'pending',
                    download_url: '',
                    download_expires_at: '',
                  },
                },
                'With complete status': {
                  value: {
                    job_identifier: 'job1',
                    status: 'complete',
                    download_url: 'https://api.intercom.io/download/reporting_data/job1',
                    download_expires_at: 1788480000,
                  },
                },
                'With failed status': {
                  value: {
                    job_identifier: 'job1',
                    status: 'failed',
                    download_url: '',
                    download_expires_at: '',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    job_identifier: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Unique identifier of the job.' }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literals(['pending', 'complete', 'failed']).annotate({
                        description: 'The status of the job.',
                      }),
                    ),
                    download_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The URL to download the export from. Empty until the job is complete.',
                      }),
                    ),
                    download_expires_at: Schema.optionalKey(
                      Schema.Union([
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          ),
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 0, {
                            expected: 'a string of at most 0 characters',
                          }),
                        ),
                      ]).annotate({
                        description:
                          'The time after which the export can no longer be downloaded, as a Unix timestamp in seconds. Empty string until the job is complete.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Not available in this API version': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'intercom_version_invalid',
                        message: 'Requested resource is not available in current API version',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description: 'When the job is not found or was created by a different teammate',
          content: {
            'application/json': {
              examples: {
                'Not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      { code: 'not_found', message: 'Export job not found for identifier: job1' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ job_identifier: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/reporting_data/get_datasets',
    describeRoute({
      summary: 'List available datasets and attributes',
      description: 'Requires the `export_reporting_data` or `read_reporting_datasets` OAuth scope.',
      tags: ['Reporting Data Export'],
      responses: {
        '200': {
          description: 'List of datasets',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    type: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['list'] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['conversation'] }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Conversation'] }),
                          ),
                          description: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'Conversation-level details: status, channel, assignee.',
                              ],
                            }),
                          ),
                          default_time_attribute_id: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['conversation.conversation_created_at'],
                            }),
                          ),
                          attributes: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The simple attribute identifier. Note that this may be ambiguous if the same name exists across different attribute types. Use qualified_id when calling the enqueue endpoint.',
                                    jsonSchemaExamples: ['conversation_id'],
                                  }),
                                ),
                                qualified_id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'A namespaced identifier that uniquely identifies the attribute across all types. Format is "prefix.name" (e.g., "people.Brand", "conversation.Brand"). Required when calling the enqueue endpoint.',
                                    jsonSchemaExamples: ['standard.conversation_id'],
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['Conversation ID'],
                                  }),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Not available in this API version': {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [
                      {
                        code: 'intercom_version_invalid',
                        message: 'Requested resource is not available in current API version',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/export/content/data',
    describeRoute({
      summary: 'Create content data export',
      tags: ['Data Export'],
      operationId: 'createDataExport',
      description:
        'To create your export job, you need to send a `POST` request to the export endpoint `https://api.intercom.io/export/content/data`.\n\nThis endpoint exports **message delivery and engagement data** for outbound content (Emails, Posts, Custom Bots, Surveys, Tours, Series, and more). The exported data includes who received each message, when they received it, and how they engaged with it (opens, clicks, replies, completions, dismissals, unsubscribes, and bounces). It does not export raw message or conversation content.\n\nThe only parameters you need to provide are the range of dates that you want exported. The range cannot be longer than 90 days.\n\n>🚧 Limit of two active jobs\n>\n> You can only have two active jobs per workspace. You will receive a HTTP status code of 429 with the message Exceeded rate limit of 2 pending content data export jobs if you attempt to create a third concurrent job.\n\n>❗️ Updated_at not included\n>\n> It should be noted that the timeframe only includes messages sent during the time period and not messages that were only updated during this period. For example, if a message was updated yesterday but sent two days ago, you would need to set the created_at_after date before the message was sent to include that in your retrieval job.\n\n>📘 Date ranges are inclusive\n>\n> Requesting data for 2018-06-01 until 2018-06-30 will get all data for those days including those specified - e.g. 2018-06-01 00:00:00 until 2018-06-30 23:59:99.\n\nRequires the `export_content_data` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    job_identifier: 'al9w983lwu88w1fd',
                    status: 'pending',
                    download_url: '',
                    download_expires_at: '',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DataExportSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Missing date': {
                  value: {
                    type: 'error.list',
                    request_id: '1a7c0e36-b249-4d85-96f1-5c03e7a2b48d',
                    errors: [
                      {
                        code: 'bad_request',
                        message: "'created_at_after' is a required parameter",
                      },
                    ],
                  },
                },
                'Date is not an integer': {
                  value: {
                    type: 'error.list',
                    request_id: '62e9b0a4-38c7-4f51-bd96-07a1c4e5f283',
                    errors: [
                      {
                        code: 'bad_request',
                        message: "'created_at_before: yesterday' must be of type Integer",
                      },
                    ],
                  },
                },
                'Dates out of order': {
                  value: {
                    type: 'error.list',
                    request_id: 'f3081b57-4c2a-49e6-85d0-2b7a6e91c340',
                    errors: [
                      {
                        code: 'bad_request',
                        message: 'created_at_after is greater than created_at_before',
                      },
                    ],
                  },
                },
                'Unknown parameter': {
                  value: {
                    type: 'error.list',
                    request_id: '9d2f4c81-706b-4e39-a5c7-13e08b6d2f95',
                    errors: [{ code: 'bad_request', message: "bad 'created_at' parameter" }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '4b6e1d09-85f2-4a37-9c60-d1a37e204b58',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '0c93a7e5-1f48-4b62-83da-6e5c702f194b',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': {
              examples: {
                'Range too long': {
                  value: {
                    type: 'error.list',
                    request_id: '7e50c938-2a61-4df7-b084-c9f2e63a51d7',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'The export period is longer than 90 days',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '429': {
          description: 'Too many concurrent jobs',
          content: {
            'application/json': {
              examples: {
                'Concurrent job limit reached': {
                  value: {
                    type: 'error.list',
                    request_id: '83b4f027-5d19-4ce6-a27f-b05e19c63d4a',
                    errors: [
                      {
                        code: 'rate_limit_exceeded',
                        message: 'Exceeded rate limit of 2 pending content data export jobs',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Content data export disabled',
          content: {
            'application/json': {
              examples: {
                'Export disabled': {
                  value: {
                    type: 'error.list',
                    request_id: 'a5c6e239-0b74-41f8-9d13-7e2b840c5f61',
                    errors: [
                      {
                        code: 'server_error',
                        message: 'Content data export is currently disabled',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateDataExportsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/content/data/:job_identifier',
    describeRoute({
      summary: 'Show content data export',
      tags: ['Data Export'],
      operationId: 'getDataExport',
      description:
        'You can view the status of your job by sending a `GET` request to the URL\n`https://api.intercom.io/export/content/data/{job_identifier}` - the `{job_identifier}` is the value returned in the response when you first created the export job. More on it can be seen in the Export Job Model.\n\n> 🚧 Jobs expire after one week\n> All jobs that have completed processing (and are thus available to download from the provided URL) will have an expiry limit of one week from when the export job was created. After this, the data will no longer be available.\n\nA job that failed is returned with a `504` status code and a `status` of `failed`. A job left in progress for more than a day is marked failed when you poll it.\n\nRequires the `export_content_data` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    job_identifier: 'braxwk3j039t6txy',
                    status: 'pending',
                    download_url: '',
                    download_expires_at: '',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DataExportSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '6ea2c705-84b3-4f19-bd68-013c7e5a2f84',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '1f73b08e-5a26-4c93-87d1-902e4b6c35fa',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Export job not found',
          content: {
            'application/json': {
              examples: {
                'Job not found': {
                  value: {
                    type: 'error.list',
                    request_id: '50a9e14c-6d82-4b37-9f05-c83e712a6d49',
                    errors: [
                      {
                        code: 'not_found',
                        message: 'Export job not found for identifier: braxwk3j039t6txy',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '504': {
          description: 'The job failed',
          content: {
            'application/json': {
              examples: {
                'Failed job': {
                  value: {
                    job_identifier: 'braxwk3j039t6txy',
                    status: 'failed',
                    download_url: '',
                    download_expires_at: '',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DataExportSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ job_identifier: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/export/cancel/:job_identifier',
    describeRoute({
      summary: 'Cancel content data export',
      tags: ['Data Export'],
      operationId: 'cancelDataExport',
      description:
        'You can cancel your job. A job that has already reached a terminal state is returned unchanged.\n\nRequires the `export_content_data` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    job_identifier: 'v134nyc2bku9hj91',
                    status: 'canceled',
                    download_url: '',
                    download_expires_at: '',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DataExportSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '7d41c093-2eb6-4a58-8f27-c590b31e6472',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '3e8b5f27-91c4-40da-b163-8f0c27a4e95d',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Export job not found',
          content: {
            'application/json': {
              examples: {
                'Job not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'b24f7e51-0a93-4c86-95d7-1e6038b2c74f',
                    errors: [
                      {
                        code: 'not_found',
                        message: 'Export job not found for identifier: v134nyc2bku9hj91',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Content data export disabled',
          content: {
            'application/json': {
              examples: {
                'Export disabled': {
                  value: {
                    type: 'error.list',
                    request_id: 'c6017af3-4958-42be-a0d1-72f3e8b5c096',
                    errors: [
                      {
                        code: 'server_error',
                        message: 'Content data export is currently disabled',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ job_identifier: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/workflows/:id',
    describeRoute({
      summary: 'Export a workflow',
      tags: ['Workflows'],
      operationId: 'exportWorkflow',
      description:
        "Export a workflow configuration by its ID. This endpoint returns the complete workflow definition including its steps, targeting rules, and attributes.\n\nThe `id` in the path is the workflow's ruleset ID, the number at the end of the workflow's URL in Intercom (`https://app.intercom.com/a/apps/<app_id>/automation/workflows/<id>`). The `workflow.id` in the response is a different ID, so don't pass it back as `id`.\n\nThis endpoint is designed for EU Data Act compliance, allowing customers to export their workflow configurations.\n",
      responses: {
        '200': {
          description: 'Workflow exported successfully',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    export_version: '1.0',
                    exported_at: '2026-01-26T12:00:00Z',
                    app_id: 12345,
                    workflow: {
                      id: '67890',
                      title: 'My Workflow',
                      description: 'A workflow that handles customer inquiries',
                      trigger_type: 'inbound_conversation',
                      state: 'live',
                      target_channels: ['chat'],
                      preferred_devices: ['desktop', 'mobile'],
                      created_at: '2025-06-15T10:30:00Z',
                      updated_at: '2026-01-20T14:45:00Z',
                      targeting: {},
                      snapshot: {},
                      attributes: [],
                      embedded_rules: [],
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(WorkflowExportSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'b68959ea-6328-4f70-83cb-e7913dba1542',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Workflow not found',
          content: {
            'application/json': {
              examples: {
                'Workflow not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'b3c8c472-8478-4f10-a29e-a23dbf921c46',
                    errors: [{ code: 'not_found', message: 'Workflow not found with id: 12345' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '503': {
          description: 'Workflow export is currently disabled',
          content: {
            'application/json': {
              examples: {
                'Workflow export disabled': {
                  value: {
                    type: 'error.list',
                    request_id: 'd92f7e84-5c31-4a2b-b8e6-9f4c3d2a1b0e',
                    errors: [
                      {
                        code: 'service_unavailable',
                        message: 'Workflow export is currently disabled',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
