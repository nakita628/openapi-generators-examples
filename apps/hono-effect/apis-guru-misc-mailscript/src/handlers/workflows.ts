import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AddWorkflowRequestSchema, SetWorkflowRequestSchema } from '../components'

export const workflowsHandler = new Hono()
  .get('/workflows', (c) => { throw new Error('Not implemented') })
  .post(
    '/workflows',
    sValidator('json', Schema.toStandardSchemaV1(AddWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/set',
    sValidator('json', Schema.toStandardSchemaV1(SetWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workflows/:workflow',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AddWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflow',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
