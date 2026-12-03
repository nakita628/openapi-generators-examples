import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  FunctionCompileRequestSchema,
  FunctionDryrunRequestSchema,
  FunctionDeploymentRequestSchema,
} from '../components'

export const functionsHandler = new Hono()
  .post('/functions/compile', sValidator('json', FunctionCompileRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/functions/dryruns', sValidator('json', FunctionDryrunRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/functions/dryruns/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/functions/deployments', sValidator('json', FunctionDeploymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/functions/deployments/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
