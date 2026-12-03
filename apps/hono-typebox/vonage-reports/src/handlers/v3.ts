import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v3Handler = new Hono().get(
  '/v3/media/:file_id',
  tbValidator(
    'param',
    Type.Object({ file_id: Type.String({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
