import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ModifyEndpointMessageSchema } from '../components'

export const xAmzTargetAmazonDmSv20160101ModifyEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint',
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
      'x-amz-target': z.literal('AmazonDMSv20160101.ModifyEndpoint'),
    }),
  ),
  sValidator('json', ModifyEndpointMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
