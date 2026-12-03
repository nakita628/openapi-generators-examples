import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const keysHandler = new Hono()
  .get('/keys', sValidator('query', type({ 'offset?': 'string', 'limit?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/keys',
    sValidator(
      'json',
      type({
        'actions?': 'string[]',
        'description?': 'string',
        'expiresAt?': 'unknown | null',
        'indexes?': 'string[]',
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/keys/L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705', (c) => { throw new Error('Not implemented') })
  .delete(
    '/keys/kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b',
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/keys/wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd',
    sValidator('json', type({ 'description?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
