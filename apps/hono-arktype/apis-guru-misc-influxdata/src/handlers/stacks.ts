import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const stacksHandler = new Hono()
  .get(
    '/stacks',
    sValidator('query', type({ orgID: 'string', 'name?': 'string', 'stackID?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks',
    sValidator(
      'json',
      type({
        'description?': 'string',
        'name?': 'string',
        'orgID?': 'string',
        'urls?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/stacks/:stack_id', sValidator('param', type({ stack_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/stacks/:stack_id',
    sValidator('param', type({ stack_id: 'string' })),
    sValidator('query', type({ orgID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stacks/:stack_id',
    sValidator('param', type({ stack_id: 'string' })),
    sValidator(
      'json',
      type({
        'additionalResources?': type(
          type({ kind: 'string', resourceID: 'string', 'templateMetaName?': 'string' }),
        ).array(),
        'description?': 'string | null',
        'name?': 'string | null',
        'templateURLs?': 'string[] | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/stacks/:stack_id/uninstall', sValidator('param', type({ stack_id: 'string' })), (c) => { throw new Error('Not implemented') })
