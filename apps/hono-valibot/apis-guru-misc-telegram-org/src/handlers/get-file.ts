import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getFileHandler = new Hono().post(
  '/getFile',
  sValidator(
    'json',
    v.object({ file_id: v.pipe(v.string(), v.description('File identifier to get info about')) }),
  ),
  sValidator(
    'form',
    v.object({ file_id: v.pipe(v.string(), v.description('File identifier to get info about')) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
