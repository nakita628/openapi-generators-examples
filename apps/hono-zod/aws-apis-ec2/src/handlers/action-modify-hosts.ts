import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DedicatedHostIdSchema } from '../components'

export const actionModifyHostsHandler = new Hono()
  .get(
    '/#Action=ModifyHosts',
    sValidator(
      'query',
      z.object({
        AutoPlacement: z.enum(['on', 'off']).exactOptional(),
        HostId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(DedicatedHostIdSchema, z.any())),
        ),
        HostRecovery: z.enum(['on', 'off']).exactOptional(),
        InstanceType: z.string().exactOptional(),
        InstanceFamily: z.string().exactOptional(),
        HostMaintenance: z.enum(['on', 'off']).exactOptional(),
        Action: z.literal('ModifyHosts'),
        Version: z.literal('2016-11-15'),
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
    '/#Action=ModifyHosts',
    sValidator(
      'query',
      z.object({ Action: z.literal('ModifyHosts'), Version: z.literal('2016-11-15') }),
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
