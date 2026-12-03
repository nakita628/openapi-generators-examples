import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const updateProjectIdHandler = new Hono().post(
  '/update#projectId',
  sValidator(
    'query',
    z.object({ projectId: z.string().meta({ description: ' Unique project identifier. ' }) }),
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
  sValidator(
    'json',
    z.object({ contents: z.string().meta({ description: ' Binary file data. ' }).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
