import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InsufficientPrivilegesExceptionSchema,
  ElasticBeanstalkServiceExceptionSchema,
  OperationInProgressExceptionSchema,
  DeletePlatformVersionResultSchema,
  PlatformVersionStillReferencedExceptionSchema,
} from '../components'

export const actionDeletePlatformVersionHandler = new Hono()
  .get(
    '/#Action=DeletePlatformVersion',
    describeRoute({
      operationId: 'GET_DeletePlatformVersion',
      description: 'Deletes the specified version of a custom platform.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeletePlatformVersionResultSchema) } },
        },
        '480': {
          description: 'OperationInProgressException',
          content: { 'text/xml': { schema: resolver(OperationInProgressExceptionSchema) } },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
        '482': {
          description: 'ElasticBeanstalkServiceException',
          content: { 'text/xml': { schema: resolver(ElasticBeanstalkServiceExceptionSchema) } },
        },
        '483': {
          description: 'PlatformVersionStillReferencedException',
          content: {
            'text/xml': { schema: resolver(PlatformVersionStillReferencedExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'PlatformArn?': 'string',
        Action: "'DeletePlatformVersion'",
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
    '/#Action=DeletePlatformVersion',
    describeRoute({
      operationId: 'POST_DeletePlatformVersion',
      description: 'Deletes the specified version of a custom platform.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeletePlatformVersionResultSchema) } },
        },
        '480': {
          description: 'OperationInProgressException',
          content: { 'text/xml': { schema: resolver(OperationInProgressExceptionSchema) } },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
        '482': {
          description: 'ElasticBeanstalkServiceException',
          content: { 'text/xml': { schema: resolver(ElasticBeanstalkServiceExceptionSchema) } },
        },
        '483': {
          description: 'PlatformVersionStillReferencedException',
          content: {
            'text/xml': { schema: resolver(PlatformVersionStillReferencedExceptionSchema) },
          },
        },
      },
    }),
    validator('query', type({ Action: "'DeletePlatformVersion'", Version: "'2010-12-01'" })),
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
