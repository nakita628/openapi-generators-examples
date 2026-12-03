import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LocationInputSchema } from '../components'

export const analyzeLocationHandler = new Hono().post(
  '/analyze-location',
  sValidator(
    'json',
    v.object({ catalogFileName: v.optional(v.string()), location: LocationInputSchema }),
  ),
  (c) => { throw new Error('Not implemented') },
)
