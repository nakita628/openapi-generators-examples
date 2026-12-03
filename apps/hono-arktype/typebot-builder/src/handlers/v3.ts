import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v3Handler = new Hono().post(
  '/v3/generate-upload-url',
  sValidator(
    'json',
    type({
      sessionId: 'string',
      blockId: 'string',
      fileName: 'string',
      'fileType?': 'string',
      'fileSize?': 'number',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
