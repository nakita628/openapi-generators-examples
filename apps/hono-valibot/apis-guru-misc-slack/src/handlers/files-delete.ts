import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const filesDeleteHandler = new Hono().post(
  '/files.delete',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator(
    'form',
    v.partial(v.object({ file: v.pipe(v.string(), v.description('ID of file to delete.')) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
