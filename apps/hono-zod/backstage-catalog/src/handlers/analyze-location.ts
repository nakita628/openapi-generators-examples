import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LocationInputSchema } from '../components'

export const analyzeLocationHandler = new Hono().post(
  '/analyze-location',
  sValidator(
    'json',
    z.object({ catalogFileName: z.string().exactOptional(), location: LocationInputSchema }),
  ),
  (c) => { throw new Error('Not implemented') },
)
