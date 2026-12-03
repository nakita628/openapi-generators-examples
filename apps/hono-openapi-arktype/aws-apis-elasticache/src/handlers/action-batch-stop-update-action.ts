import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterValueExceptionSchema,
  UpdateActionResultsMessageSchema,
  StringSchema,
  ServiceUpdateNotFoundFaultSchema,
} from '../components'

export const actionBatchStopUpdateActionHandler = new Hono()
  .get(
    '/#Action=BatchStopUpdateAction',
    describeRoute({
      operationId: 'GET_BatchStopUpdateAction',
      description:
        'Stop the service update. For more information on service updates and stopping them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/stopping-self-service-updates.html">Stopping Service Updates</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateActionResultsMessageSchema) } },
        },
        '480': {
          description: 'ServiceUpdateNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceUpdateNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'ReplicationGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        ),
        'CacheClusterIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        ),
        ServiceUpdateName: 'string',
        Action: "'BatchStopUpdateAction'",
        Version: "'2015-02-02'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=BatchStopUpdateAction',
    describeRoute({
      operationId: 'POST_BatchStopUpdateAction',
      description:
        'Stop the service update. For more information on service updates and stopping them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/stopping-self-service-updates.html">Stopping Service Updates</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateActionResultsMessageSchema) } },
        },
        '480': {
          description: 'ServiceUpdateNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceUpdateNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'BatchStopUpdateAction'", Version: "'2015-02-02'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
