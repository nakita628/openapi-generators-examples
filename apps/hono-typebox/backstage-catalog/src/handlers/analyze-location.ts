import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LocationInputSchema } from '../components'

export const analyzeLocationHandler = new Hono().post(
  '/analyze-location',
  tbValidator(
    'json',
    Type.Object({ catalogFileName: Type.Optional(Type.String()), location: LocationInputSchema }),
  ),
  (c) => { throw new Error('Not implemented') },
)
