import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EdgeEnvironmentProjectsListSchemaSchema, TokenStringListSchemaSchema } from '../components'

export const edgeHandler = new Hono()
  .post(
    '/edge/validate',
    sValidator('json', Schema.toStandardSchemaV1(TokenStringListSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge/issue-token',
    sValidator('json', Schema.toStandardSchemaV1(EdgeEnvironmentProjectsListSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
