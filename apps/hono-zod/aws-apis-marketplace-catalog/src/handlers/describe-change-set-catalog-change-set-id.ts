import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const describeChangeSetCatalogChangeSetIdHandler = new Hono().get(
  '/DescribeChangeSet#catalog&changeSetId',
  sValidator(
    'query',
    z.object({
      catalog: z
        .string()
        .regex(/^[a-zA-Z]+$/)
        .min(1)
        .max(64),
      changeSetId: z
        .string()
        .regex(/^[\w\-]+$/)
        .min(1)
        .max(255),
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
