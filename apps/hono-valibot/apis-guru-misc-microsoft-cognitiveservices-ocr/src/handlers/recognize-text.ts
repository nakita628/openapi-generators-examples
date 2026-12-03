import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ImageUrlSchema } from '../components'

export const recognizeTextHandler = new Hono().post(
  '/recognizeText',
  sValidator('query', v.object({ mode: v.picklist(['Handwritten', 'Printed']) })),
  sValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
