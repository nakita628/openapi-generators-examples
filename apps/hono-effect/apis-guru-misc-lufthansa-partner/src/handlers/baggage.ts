import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const baggageHandler = new Hono().get(
  '/baggage/baggagetripandcontact/:searchID',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ searchID: Schema.String }))),
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
