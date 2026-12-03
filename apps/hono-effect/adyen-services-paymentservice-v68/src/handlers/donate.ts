import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DonationRequestSchema } from '../components'

export const donateHandler = new Hono().post(
  '/donate',
  sValidator('json', Schema.toStandardSchemaV1(DonationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
