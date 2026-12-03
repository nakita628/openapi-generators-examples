import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { EdgeEnvironmentProjectsListSchemaSchema, TokenStringListSchemaSchema } from '../components'

export const edgeHandler = new Hono()
  .post('/edge/validate', tbValidator('json', TokenStringListSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/edge/issue-token',
    tbValidator('json', EdgeEnvironmentProjectsListSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
