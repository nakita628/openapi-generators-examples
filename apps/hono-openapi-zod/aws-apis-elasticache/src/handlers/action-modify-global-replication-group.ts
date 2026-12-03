import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  GlobalReplicationGroupNotFoundFaultSchema,
  InvalidGlobalReplicationGroupStateFaultSchema,
  ModifyGlobalReplicationGroupResultSchema,
} from '../components'

export const actionModifyGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=ModifyGlobalReplicationGroup',
    describeRoute({
      operationId: 'GET_ModifyGlobalReplicationGroup',
      description: 'Modifies the settings for a Global datastore.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyGlobalReplicationGroupResultSchema) } },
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
      },
    }),
    validator(
      'query',
      z.object({
        GlobalReplicationGroupId: z.string(),
        ApplyImmediately: z.stringbool(),
        CacheNodeType: z.string().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        CacheParameterGroupName: z.string().exactOptional(),
        GlobalReplicationGroupDescription: z.string().exactOptional(),
        AutomaticFailoverEnabled: z.stringbool().exactOptional(),
        Action: z.literal('ModifyGlobalReplicationGroup'),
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
    '/#Action=ModifyGlobalReplicationGroup',
    describeRoute({
      operationId: 'POST_ModifyGlobalReplicationGroup',
      description: 'Modifies the settings for a Global datastore.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyGlobalReplicationGroupResultSchema) } },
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
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyGlobalReplicationGroup'),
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
