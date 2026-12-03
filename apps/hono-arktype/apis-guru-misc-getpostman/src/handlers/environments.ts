import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const environmentsHandler = new Hono()
  .get('/environments', (c) => { throw new Error('Not implemented') })
  .post(
    '/environments',
    sValidator(
      'json',
      type({
        'environment?': type({
          'name?': 'string',
          'values?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environment_uid',
    sValidator('param', type({ environment_uid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/environments/:environment_uid',
    sValidator('param', type({ environment_uid: 'string' })),
    sValidator(
      'json',
      type({
        'environment?': type({
          'name?': 'string',
          'values?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environment_uid',
    sValidator('param', type({ environment_uid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
