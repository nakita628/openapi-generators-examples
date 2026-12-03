import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ThreeDSAvailabilityRequestSchema } from '../components'

export const get3dsAvailabilityHandler = new Hono().post(
  '/get3dsAvailability',
  tbValidator('json', ThreeDSAvailabilityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
