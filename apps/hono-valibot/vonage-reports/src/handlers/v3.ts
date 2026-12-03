import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v3Handler = new Hono().get(
  '/v3/media/:file_id',
  sValidator(
    'param',
    v.object({
      file_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
