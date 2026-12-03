import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  StringSchema,
  GlobalReplicationGroupNotFoundFaultSchema,
  InvalidGlobalReplicationGroupStateFaultSchema,
  DecreaseNodeGroupsInGlobalReplicationGroupResultSchema,
} from '../components'

export const actionDecreaseNodeGroupsInGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=DecreaseNodeGroupsInGlobalReplicationGroup',
    describeRoute({
      operationId: 'GET_DecreaseNodeGroupsInGlobalReplicationGroup',
      description: 'Decreases the number of node groups in a Global datastore',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DecreaseNodeGroupsInGlobalReplicationGroupResultSchema),
            },
          },
        },
        '480': {
          description: 'GlobalReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalReplicationGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidGlobalReplicationGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidGlobalReplicationGroupStateFaultSchema) },
          },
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
        GlobalReplicationGroupId: z.string(),
        NodeGroupCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        GlobalNodeGroupsToRemove: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        GlobalNodeGroupsToRetain: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        ApplyImmediately: z.stringbool(),
        Action: z.literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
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
    '/#Action=DecreaseNodeGroupsInGlobalReplicationGroup',
    describeRoute({
      operationId: 'POST_DecreaseNodeGroupsInGlobalReplicationGroup',
      description: 'Decreases the number of node groups in a Global datastore',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DecreaseNodeGroupsInGlobalReplicationGroupResultSchema),
            },
          },
        },
        '480': {
          description: 'GlobalReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalReplicationGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidGlobalReplicationGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidGlobalReplicationGroupStateFaultSchema) },
          },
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
        Action: z.literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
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
