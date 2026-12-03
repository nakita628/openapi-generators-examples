import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ApplicationGetRequestSchema } from '../components'

export const applicationHandler = new Hono().post(
  '/application/get',
  sValidator('json', Schema.toStandardSchemaV1(ApplicationGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
