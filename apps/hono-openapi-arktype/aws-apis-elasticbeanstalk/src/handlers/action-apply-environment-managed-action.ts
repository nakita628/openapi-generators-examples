import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApplyEnvironmentManagedActionResultSchema,
  ElasticBeanstalkServiceExceptionSchema,
  ManagedActionInvalidStateExceptionSchema,
} from '../components'

export const actionApplyEnvironmentManagedActionHandler = new Hono()
  .get(
    '/#Action=ApplyEnvironmentManagedAction',
    describeRoute({
      operationId: 'GET_ApplyEnvironmentManagedAction',
      description:
        'Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ApplyEnvironmentManagedActionResultSchema) } },
        },
        '480': {
          description: 'ElasticBeanstalkServiceException',
          content: { 'text/xml': { schema: resolver(ElasticBeanstalkServiceExceptionSchema) } },
        },
        '481': {
          description: 'ManagedActionInvalidStateException',
          content: { 'text/xml': { schema: resolver(ManagedActionInvalidStateExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'EnvironmentName?': 'string',
        'EnvironmentId?': 'string',
        ActionId: 'string',
        Action: "'ApplyEnvironmentManagedAction'",
        Version: "'2010-12-01'",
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
    '/#Action=ApplyEnvironmentManagedAction',
    describeRoute({
      operationId: 'POST_ApplyEnvironmentManagedAction',
      description:
        'Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ApplyEnvironmentManagedActionResultSchema) } },
        },
        '480': {
          description: 'ElasticBeanstalkServiceException',
          content: { 'text/xml': { schema: resolver(ElasticBeanstalkServiceExceptionSchema) } },
        },
        '481': {
          description: 'ManagedActionInvalidStateException',
          content: { 'text/xml': { schema: resolver(ManagedActionInvalidStateExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'ApplyEnvironmentManagedAction'", Version: "'2010-12-01'" }),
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
