import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateWorkflowSchema } from '../components'

export const rootHandler = new Hono().post(
  '/',
  tbValidator('json', CreateWorkflowSchema),
  (c) => { throw new Error('Not implemented') },
)
