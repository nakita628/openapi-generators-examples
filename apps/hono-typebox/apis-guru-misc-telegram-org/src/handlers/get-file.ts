import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getFileHandler = new Hono().post(
  '/getFile',
  tbValidator(
    'json',
    Type.Object({ file_id: Type.String({ description: 'File identifier to get info about' }) }),
  ),
  tbValidator(
    'form',
    Type.Object({ file_id: Type.String({ description: 'File identifier to get info about' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
