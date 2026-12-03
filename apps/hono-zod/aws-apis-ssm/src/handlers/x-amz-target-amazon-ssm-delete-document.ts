import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeleteDocumentRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDeleteDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteDocument',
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
      'x-amz-target': z.literal('AmazonSSM.DeleteDocument'),
    }),
  ),
  sValidator('json', DeleteDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
