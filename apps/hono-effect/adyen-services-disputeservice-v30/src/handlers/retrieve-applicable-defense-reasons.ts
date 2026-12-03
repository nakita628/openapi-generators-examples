import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DefenseReasonsRequestSchema } from '../components'

export const retrieveApplicableDefenseReasonsHandler = new Hono().post(
  '/retrieveApplicableDefenseReasons',
  sValidator('json', Schema.toStandardSchemaV1(DefenseReasonsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
