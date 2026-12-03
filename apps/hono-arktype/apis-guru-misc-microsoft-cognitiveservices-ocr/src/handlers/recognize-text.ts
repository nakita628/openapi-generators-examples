import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImageUrlSchema } from '../components'

export const recognizeTextHandler = new Hono().post(
  '/recognizeText',
  sValidator('query', type({ mode: "'Handwritten' | 'Printed'" })),
  sValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
