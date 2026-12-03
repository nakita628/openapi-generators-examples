import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { EdgeEnvironmentProjectsListSchemaSchema, TokenStringListSchemaSchema } from '../components'

export const edgeHandler = new Hono()
  .post('/edge/validate', sValidator('json', TokenStringListSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/edge/issue-token', sValidator('json', EdgeEnvironmentProjectsListSchemaSchema), (c) => { throw new Error('Not implemented') })
