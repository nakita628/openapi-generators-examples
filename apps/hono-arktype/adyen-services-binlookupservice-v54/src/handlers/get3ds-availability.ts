import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ThreeDSAvailabilityRequestSchema } from '../components'

export const get3dsAvailabilityHandler = new Hono().post(
  '/get3dsAvailability',
  sValidator('json', ThreeDSAvailabilityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
