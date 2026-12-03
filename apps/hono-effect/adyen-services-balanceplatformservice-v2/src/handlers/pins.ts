import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PinChangeRequestSchema, RevealPinRequestSchema } from '../components'

export const pinsHandler = new Hono()
  .post(
    '/pins/change',
    sValidator('json', Schema.toStandardSchemaV1(PinChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins/reveal',
    sValidator('json', Schema.toStandardSchemaV1(RevealPinRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
