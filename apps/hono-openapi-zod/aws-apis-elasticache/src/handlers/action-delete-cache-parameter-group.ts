import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CacheParameterGroupNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidCacheParameterGroupStateFaultSchema,
} from '../components'

export const actionDeleteCacheParameterGroupHandler = new Hono()
  .get(
    '/#Action=DeleteCacheParameterGroup',
    describeRoute({
      operationId: 'GET_DeleteCacheParameterGroup',
      description:
        'Deletes the specified cache parameter group. You cannot delete a cache parameter group if it is associated with any cache clusters. You cannot delete the default cache parameter groups in your account.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidCacheParameterGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheParameterGroupStateFaultSchema) } },
        },
        '481': {
          description: 'CacheParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheParameterGroupNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        CacheParameterGroupName: z.string(),
        Action: z.literal('DeleteCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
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
    '/#Action=DeleteCacheParameterGroup',
    describeRoute({
      operationId: 'POST_DeleteCacheParameterGroup',
      description:
        'Deletes the specified cache parameter group. You cannot delete a cache parameter group if it is associated with any cache clusters. You cannot delete the default cache parameter groups in your account.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidCacheParameterGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheParameterGroupStateFaultSchema) } },
        },
        '481': {
          description: 'CacheParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheParameterGroupNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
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
