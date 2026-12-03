import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProjectRequestSchema } from '../components'

export const projectsHandler = new Hono()
  .get('/projects/', (c) => { throw new Error('Not implemented') })
  .post(
    '/projects/',
    sValidator('json', Schema.toStandardSchemaV1(ProjectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_number/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ project_number: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
