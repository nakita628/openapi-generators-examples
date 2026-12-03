import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const importHandler = new Hono().post(
  '/import/images',
  sValidator(
    'form',
    v.object({ archive_file: v.pipe(v.file(), v.description('anchore image tar archive.')) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
