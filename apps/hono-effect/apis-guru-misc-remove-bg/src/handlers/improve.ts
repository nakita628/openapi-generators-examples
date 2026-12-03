import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ImprovementProgramJsonSchema } from '../components'

export const improveHandler = new Hono().post(
  '/improve',
  sValidator('json', Schema.toStandardSchemaV1(ImprovementProgramJsonSchema)),
  sValidator('form', Schema.toStandardSchemaV1(ImprovementProgramJsonSchema)),
  (c) => { throw new Error('Not implemented') },
)
