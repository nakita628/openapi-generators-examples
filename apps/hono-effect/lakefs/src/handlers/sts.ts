import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StsAuthRequestSchema } from '../components'

export const stsHandler = new Hono().post(
  '/sts/login',
  sValidator('json', Schema.toStandardSchemaV1(StsAuthRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
