import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LocationInputSchema } from '../components'

export const analyzeLocationHandler = new Hono().post(
  '/analyze-location',
  sValidator('json', type({ 'catalogFileName?': 'string', location: LocationInputSchema })),
  (c) => { throw new Error('Not implemented') },
)
