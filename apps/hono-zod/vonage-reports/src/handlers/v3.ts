import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v3Handler = new Hono().get(
  '/v3/media/:file_id',
  sValidator(
    'param',
    z.object({ file_id: z.string().meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
