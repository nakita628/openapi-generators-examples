import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const importHandler = new Hono().post(
  '/import/images',
  tbValidator(
    'form',
    Type.Object({ archive_file: Type.String({ description: 'anchore image tar archive.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
