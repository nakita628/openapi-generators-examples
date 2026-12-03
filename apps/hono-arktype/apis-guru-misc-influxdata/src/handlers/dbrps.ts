import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DBRPSchema, DBRPUpdateSchema } from '../components'

export const dbrpsHandler = new Hono()
  .get(
    '/dbrps',
    sValidator(
      'query',
      type({
        orgID: 'string',
        'id?': 'string',
        'bucketID?': 'string',
        'default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'db?': 'string',
        'rp?': 'string',
      }),
    ),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbrps',
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', DBRPSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbrps/:dbrpID',
    sValidator('param', type({ dbrpID: 'string' })),
    sValidator('query', type({ orgID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbrps/:dbrpID',
    sValidator('param', type({ dbrpID: 'string' })),
    sValidator('query', type({ orgID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dbrps/:dbrpID',
    sValidator('param', type({ dbrpID: 'string' })),
    sValidator('query', type({ orgID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', DBRPUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
