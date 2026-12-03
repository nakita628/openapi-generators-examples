import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateRepoOptionSchema } from '../components'

export const orgHandler = new Hono().post(
  '/org/:org/repos',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String }))),
  sValidator('json', Schema.toStandardSchemaV1(CreateRepoOptionSchema)),
  (c) => { throw new Error('Not implemented') },
)
