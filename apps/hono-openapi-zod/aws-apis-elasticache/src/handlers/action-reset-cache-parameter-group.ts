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

export const actionResetCacheParameterGroupHandler = new Hono()
  .get(
    '/#Action=ResetCacheParameterGroup',
    describeRoute({
      operationId: 'GET_ResetCacheParameterGroup',
      description:
        'Modifies the parameters of a cache parameter group to the engine or system default value. You can reset specific parameters by submitting a list of parameter names. To reset the entire cache parameter group, specify the <code>ResetAllParameters</code> and <code>CacheParameterGroupName</code> parameters.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CacheParameterGroupNameMessageSchema) } },
        },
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
        ResetAllParameters: z.stringbool().exactOptional(),
        ParameterNameValues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ParameterNameValueSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('ResetCacheParameterGroup'),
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
    '/#Action=ResetCacheParameterGroup',
    describeRoute({
      operationId: 'POST_ResetCacheParameterGroup',
      description:
        'Modifies the parameters of a cache parameter group to the engine or system default value. You can reset specific parameters by submitting a list of parameter names. To reset the entire cache parameter group, specify the <code>ResetAllParameters</code> and <code>CacheParameterGroupName</code> parameters.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CacheParameterGroupNameMessageSchema) } },
        },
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
      z.object({ Action: z.literal('ResetCacheParameterGroup'), Version: z.literal('2015-02-02') }),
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
