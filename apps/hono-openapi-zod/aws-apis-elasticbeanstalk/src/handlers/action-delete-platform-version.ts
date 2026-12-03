import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        PlatformArn: z.string().exactOptional(),
        Action: z.literal('DeletePlatformVersion'),
        Version: z.literal('2010-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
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
    validator(
      'query',
      z.object({ Action: z.literal('DeletePlatformVersion'), Version: z.literal('2010-12-01') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
