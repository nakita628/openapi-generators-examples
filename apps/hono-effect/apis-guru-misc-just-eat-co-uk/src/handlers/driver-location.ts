import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DriverLocationSchema } from '../components'

export const driverLocationHandler = new Hono().put(
  '/driver-location',
  sValidator('json', Schema.toStandardSchemaV1(DriverLocationSchema)),
  (c) => { throw new Error('Not implemented') },
)
