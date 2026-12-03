import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ExportAddressRequestSchema } from '../components'

export const exportAddressHandler = new Hono().post(
  '/exportAddress',
  tbValidator(
    'header',
    Type.Object({ authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }) }),
  ),
  tbValidator('json', ExportAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
