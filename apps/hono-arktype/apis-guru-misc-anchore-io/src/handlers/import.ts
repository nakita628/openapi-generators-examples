import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const importHandler = new Hono().post(
  '/import/images',
  sValidator('form', type({ archive_file: type('File').describe('anchore image tar archive.') })),
  (c) => { throw new Error('Not implemented') },
)
