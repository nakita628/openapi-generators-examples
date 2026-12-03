import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TargetIdsSchema } from '../components'

export const targetActionsHandler = new Hono().post(
  '/target-actions/',
  sValidator('json', Schema.toStandardSchemaV1(TargetIdsSchema)),
  (c) => { throw new Error('Not implemented') },
)
