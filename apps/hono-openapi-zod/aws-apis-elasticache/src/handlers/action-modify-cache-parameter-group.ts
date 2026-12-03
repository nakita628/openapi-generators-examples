import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CacheParameterGroupNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidCacheParameterGroupStateFaultSchema,
  InvalidGlobalReplicationGroupStateFaultSchema,
  CacheParameterGroupNameMessageSchema,
  ParameterNameValueSchema,
} from '../components'

export const actionModifyCacheParameterGroupHandler = new Hono()
  .get(
    '/#Action=ModifyCacheParameterGroup',
    describeRoute({
      operationId: 'GET_ModifyCacheParameterGroup',
      description:
        'Modifies the parameters of a cache parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CacheParameterGroupNameMessageSchema) } },
        },
        '480': {
          description: 'CacheParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheParameterGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidCacheParameterGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheParameterGroupStateFaultSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
        '484': {
          description: 'InvalidGlobalReplicationGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidGlobalReplicationGroupStateFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        CacheParameterGroupName: z.string(),
        ParameterNameValues: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ParameterNameValueSchema, z.any())),
        ),
        Action: z.literal('ModifyCacheParameterGroup'),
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
    '/#Action=ModifyCacheParameterGroup',
    describeRoute({
      operationId: 'POST_ModifyCacheParameterGroup',
      description:
        'Modifies the parameters of a cache parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CacheParameterGroupNameMessageSchema) } },
        },
        '480': {
          description: 'CacheParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheParameterGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidCacheParameterGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheParameterGroupStateFaultSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
        '484': {
          description: 'InvalidGlobalReplicationGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidGlobalReplicationGroupStateFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyCacheParameterGroup'),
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
