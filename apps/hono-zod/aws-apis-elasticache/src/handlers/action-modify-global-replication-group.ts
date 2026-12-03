import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionModifyGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=ModifyGlobalReplicationGroup',
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      z.object({
        Action: z.literal('ModifyGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    ),
    sValidator(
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
