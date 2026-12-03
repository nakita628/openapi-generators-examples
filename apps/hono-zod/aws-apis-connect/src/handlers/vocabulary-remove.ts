import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const vocabularyRemoveHandler = new Hono().post(
  '/vocabulary-remove/:InstanceId/:VocabularyId',
  sValidator(
    'param',
    z.object({ InstanceId: z.string().min(1).max(100), VocabularyId: z.string().min(1).max(500) }),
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
