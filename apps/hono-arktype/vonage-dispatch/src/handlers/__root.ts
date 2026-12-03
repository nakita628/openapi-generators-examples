import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateWorkflowSchema } from '../components'

export const rootHandler = new Hono().post('/', sValidator('json', CreateWorkflowSchema), (c) => { throw new Error('Not implemented') })
