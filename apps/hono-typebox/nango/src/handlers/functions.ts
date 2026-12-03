import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  FunctionCompileRequestSchema,
  FunctionDryrunRequestSchema,
  FunctionDeploymentRequestSchema,
} from '../components'

export const functionsHandler = new Hono()
  .post('/functions/compile', tbValidator('json', FunctionCompileRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/functions/dryruns', tbValidator('json', FunctionDryrunRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/functions/dryruns/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/functions/deployments', tbValidator('json', FunctionDeploymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/functions/deployments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
