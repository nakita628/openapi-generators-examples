import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        PlatformArn: v.optional(v.string()),
        Action: v.literal('DeletePlatformVersion'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
    validator(
      'query',
      v.object({ Action: v.literal('DeletePlatformVersion'), Version: v.literal('2010-12-01') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
