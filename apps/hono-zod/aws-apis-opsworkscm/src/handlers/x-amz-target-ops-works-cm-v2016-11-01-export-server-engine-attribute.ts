import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ExportServerEngineAttributeRequestSchema } from '../components'

export const xAmzTargetOpsWorksCmV20161101ExportServerEngineAttributeHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute',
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
      'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.ExportServerEngineAttribute'),
    }),
  ),
  sValidator('json', ExportServerEngineAttributeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
