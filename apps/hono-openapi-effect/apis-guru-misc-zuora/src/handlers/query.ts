import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DataQueryErrorResponseSchema,
  DeleteDataQueryJobResponseSchema,
  GetDataQueryJobResponseSchema,
  GetDataQueryJobsResponseSchema,
  SubmitDataQueryResponseSchema,
} from '../components'

export const queryHandler = new Hono()
  .get(
    '/query/jobs',
    describeRoute({
      description:
        'Returns a list of [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) jobs that have been created in your Zuora tenant. You can filter the list by status.\n\nIf you are an administrator, you can retrieve all the query jobs in your tenant. Otherwise, you can only retrieve your own query jobs.\n',
      operationId: 'GET_DataQueryJobs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        id: 'bf3b5640-ddd1-4b4f-9a81-906ec2b84a89',
                        query:
                          "SELECT s.id FROM Subscription s JOIN RatePlan rp ON s.id = rp.subscriptionid WHERE rp.name = 'Premium Monthly'",
                        queryStatus: 'in_progress',
                        remainingRetries: 3,
                        updatedOn: '2018-08-17T13:14:38.855Z',
                      },
                      {
                        dataFile:
                          'https://example.s3.us-west-2.amazonaws.com/3a3e85c4-96e7-486b-ae02-827120104301_24921638725108715.json?X-Amz-Security-Token=...',
                        id: '3a3e85c4-96e7-486b-ae02-827120104301',
                        outputRows: 24516,
                        processingTime: 9212,
                        query:
                          'SELECT accountnumber, balance FROM Account WHERE Account.balance > 100',
                        queryStatus: 'completed',
                        remainingRetries: 3,
                        updatedOn: '2018-08-17T13:14:19.17Z',
                      },
                    ],
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(GetDataQueryJobsResponseSchema)),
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
      summary: 'List data query jobs',
      tags: ['Data Queries'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queryStatus: Schema.optionalKey(
            Schema.Literals(['accepted', 'in_progress', 'completed', 'failed', 'cancelled']),
          ),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'zuora-entity-ids': Schema.optionalKey(Schema.String),
          'zuora-track-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/jobs',
    describeRoute({
      description:
        'Submits a [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) to be performed by Zuora and creates a query job. You can use [Retrieve a data query job](#operation/GET_DataQueryJob) to track the status of the query job and obtain the URL of the query results.\n',
      operationId: 'POST_DataQueryJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      id: '3a3e85c4-96e7-486b-ae02-827120104301',
                      query:
                        'SELECT accountnumber, balance FROM Account WHERE Account.balance > 100',
                      queryStatus: 'accepted',
                      remainingRetries: 3,
                      updatedOn: '2018-08-17T13:14:18.204Z',
                    },
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(SubmitDataQueryResponseSchema)),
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
        '400': {
          content: {
            'application/json': {
              examples: { response: { value: { code: 400, message: 'Unable to process JSON' } } },
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(DataQueryErrorResponseSchema)),
            },
          },
          description: 'Bad Request',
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
      summary: 'Submit a data query',
      tags: ['Data Queries'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'zuora-entity-ids': Schema.optionalKey(Schema.String),
          'zuora-track-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/jobs/:job-id',
    describeRoute({
      description:
        'Retrieves a [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) job. You can use this operation to track the status of the query job and obtain the URL of the query results.\n\nIf you are an administrator, you can retrieve every query job in your tenant. \n\nIf you are a non-admin user and try to retrieve a query job that you are not the owner of, you will get a 403 response indicating that you are forbidden from viewing this job. As a non-admin user, you can only retrieve your own query job.\n',
      operationId: 'GET_DataQueryJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      dataFile:
                        'https://example.s3.us-west-2.amazonaws.com/3a3e85c4-96e7-486b-ae02-827120104301_24921638725108715.json?X-Amz-Security-Token=...',
                      id: '3a3e85c4-96e7-486b-ae02-827120104301',
                      outputRows: 24516,
                      processingTime: 9212,
                      query:
                        'SELECT accountnumber, balance FROM Account WHERE Account.balance > 100',
                      queryStatus: 'completed',
                      remainingRetries: 3,
                      updatedOn: '2018-08-17T13:14:19.17Z',
                    },
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(GetDataQueryJobResponseSchema)),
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
        '403': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    code: 1009,
                    message:
                      'Access denied for restricted job ea50af05-6163-47e1-bf9b-c8e10648d8a3',
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(DataQueryErrorResponseSchema)),
            },
          },
          description: 'Forbidden',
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
                    code: 1001,
                    message: 'No such query: 1e8e8586-5366-4cdf-a01d-fae3b2cf8427',
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(DataQueryErrorResponseSchema)),
            },
          },
          description: 'Not Found',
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
      summary: 'Retrieve a data query job',
      tags: ['Data Queries'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'job-id': Schema.String.check(
            Schema.isUUID(),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'zuora-entity-ids': Schema.optionalKey(Schema.String),
          'zuora-track-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/query/jobs/:job-id',
    describeRoute({
      description:
        'Cancels a [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) job, which prevents Zuora from performing the query. This operation is only applicable if the status of the query job is `accepted` or `in_progress`.\n',
      operationId: 'DELETE_DataQueryJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      id: '3a3e85c4-96e7-486b-ae02-827120104301',
                      query:
                        'SELECT accountnumber, balance FROM Account WHERE Account.balance > 100',
                      queryStatus: 'cancelled',
                      remainingRetries: 3,
                      updatedOn: '2018-08-17T13:22:16.965Z',
                    },
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteDataQueryJobResponseSchema)),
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
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    code: 1003,
                    message:
                      'Query job c20a8ff4-3960-4c85-b067-d5259035f523 is not in accepted or in_progress status',
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(DataQueryErrorResponseSchema)),
            },
          },
          description: 'Bad Request',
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
      summary: 'Cancel a data query job',
      tags: ['Data Queries'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'job-id': Schema.String.check(
            Schema.isUUID(),
            Schema.makeFilter((input) => [...input].length === 64, {
              expected: 'a string of 64 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'zuora-entity-ids': Schema.optionalKey(Schema.String),
          'zuora-track-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
