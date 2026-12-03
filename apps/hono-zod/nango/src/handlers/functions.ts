import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  FunctionCompileRequestSchema,
  FunctionDryrunRequestSchema,
  FunctionDeploymentRequestSchema,
} from '../components'

export const functionsHandler = new Hono()
  .post('/functions/compile', sValidator('json', FunctionCompileRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/functions/dryruns', sValidator('json', FunctionDryrunRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/functions/dryruns/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post('/functions/deployments', sValidator('json', FunctionDeploymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/functions/deployments/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
