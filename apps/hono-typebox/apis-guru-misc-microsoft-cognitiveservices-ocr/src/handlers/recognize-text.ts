import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ImageUrlSchema } from '../components'

export const recognizeTextHandler = new Hono().post(
  '/recognizeText',
  tbValidator(
    'query',
    Type.Object({ mode: Type.Union([Type.Literal('Handwritten'), Type.Literal('Printed')]) }),
  ),
  tbValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
