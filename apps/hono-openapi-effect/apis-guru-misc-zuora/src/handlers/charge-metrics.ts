import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ChargeMetricsDiscountAllocationDetailResponseSchema,
  ChargeMetricsResponseSchema,
  CommonReasonsErrorResponseSchema,
} from '../components'

export const chargeMetricsHandler = new Hono()
  .get(
    '/charge-metrics/data/charge-metrics',
    describeRoute({
      description:
        'Retrieves key charge metrics about rate plan charges that have changes in a specified time range.\n\nThe purpose of `fromTimestamp` and `toTimestamp` is to synchronize charge metrics data incrementally. \n',
      operationId: 'GET_ChargeMetrics',
      responses: {
        '200': {
          content: {
            'application/json-seq': {
              examples: {
                response: {
                  value: {
                    amendmentId: '2c92a00770ec485c01710777fe944f82',
                    amendmentType: 'NewProduct',
                    chargeNumber: 'C-00000001',
                    createdOn: '2020-01-01T00:00:01+00:00',
                    currency: 'USD',
                    deleted: false,
                    endDate: '2020-04-01',
                    id: '8c6bab39-317b-471f-8c6d-9c23649ac548',
                    invoiceOwnerAccountNumber: 'A-00000001',
                    mrrDiscountAmount: 10,
                    mrrGrossAmount: 100,
                    mrrNetAmount: 90,
                    productId: '2c92a0f94fded238014ff66557c22724',
                    productRatePlanChargeId: '2c92a00770ec485c01710777fe944f82',
                    productRatePlanId: '2c92a0f94fded238014ff6655d9127cc',
                    ratePlanChargeId: '2c92a00770ec485c01710777ff284f8b',
                    startDate: '2020-01-01',
                    subscriptionName: 'A-S0000001',
                    subscriptionOwnerAccountNumber: 'A-00000001',
                    tcvDiscountAmount: 30,
                    tcvGrossAmount: 300,
                    tcvNetAmount: 270,
                    updatedOn: '2020-01-01T00:00:01+00:00',
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(ChargeMetricsResponseSchema)),
            },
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
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    reasons: [
                      {
                        code: '53400020',
                        message: "'toTimestamp' must be after the 'fromTimestamp'.",
                      },
                    ],
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(CommonReasonsErrorResponseSchema)),
            },
          },
          description: 'Invalid Parameters',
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
        '429': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    reasons: [
                      {
                        code: '53400070',
                        message: 'Only two requests are allowed within any 24-hour window.',
                      },
                    ],
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(CommonReasonsErrorResponseSchema)),
            },
          },
          description: 'Rate limited',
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
            'Retry-After': {
              description: 'The interval of seconds that you have to wait before another retry.\n',
              schema: { type: 'integer' },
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
        '500': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { reasons: [{ code: '53400060', message: 'Internal error detected.' }] },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(CommonReasonsErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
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
      summary: 'List charge metrics by time range',
      tags: ['Charge Metrics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromTimestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          toTimestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'zuora-track-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          'zuora-entity-ids': Schema.optionalKey(Schema.String),
          accept: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charge-metrics/data/charge-metrics-discount-allocation-detail',
    describeRoute({
      description:
        'Retrieves discount allocation details about rate plan charges that have changes in a specified time range.\n\nThe purpose of `fromTimestamp` and `toTimestamp` is to synchronize discount allocation details incrementally. \n',
      operationId: 'GET_ChargeMetricsDiscountAllocationDetails',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(
                Schema.toStandardSchemaV1(ChargeMetricsDiscountAllocationDetailResponseSchema),
              ),
            },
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
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    reasons: [
                      {
                        code: '53410020',
                        message: "'toTimestamp' must be after the 'fromTimestamp'.",
                      },
                    ],
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(CommonReasonsErrorResponseSchema)),
            },
          },
          description: 'Invalid Parameters',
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
        '429': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    reasons: [
                      {
                        code: '53410070',
                        message: 'Only two requests are allowed within any 24-hour window.',
                      },
                    ],
                  },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(CommonReasonsErrorResponseSchema)),
            },
          },
          description: 'Rate limited',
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
            'Retry-After': {
              description: 'The interval of seconds that you have to wait before another retry.\n',
              schema: { type: 'integer' },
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
        '500': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { reasons: [{ code: '53410060', message: 'Internal error detected.' }] },
                },
              },
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(CommonReasonsErrorResponseSchema)),
            },
          },
          description: 'Internal Error',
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
      summary: 'List discount allocation details by time range',
      tags: ['Charge Metrics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromTimestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          toTimestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'zuora-track-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          'zuora-entity-ids': Schema.optionalKey(Schema.String),
          accept: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
