import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ImageUrlSchema } from '../components'

export const recognizeTextHandler = new Hono().post(
  '/recognizeText',
  sValidator('query', z.object({ mode: z.enum(['Handwritten', 'Printed']) })),
  sValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
