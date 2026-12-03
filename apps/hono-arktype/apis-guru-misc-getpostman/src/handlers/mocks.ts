import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const mocksHandler = new Hono()
  .get('/mocks', (c) => { throw new Error('Not implemented') })
  .post(
    '/mocks',
    sValidator(
      'json',
      type({ 'mock?': type({ 'collection?': 'string', 'environment?': 'string' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mocks/:mock_uid', sValidator('param', type({ mock_uid: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/mocks/:mock_uid',
    sValidator('param', type({ mock_uid: 'string' })),
    sValidator(
      'json',
      type({
        'mock?': type({
          'description?': 'string',
          'environment?': 'string',
          'name?': 'string',
          'private?': 'boolean',
          'versionTag?': 'string',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/mocks/:mock_uid', sValidator('param', type({ mock_uid: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/mocks/:mock_uid/publish', sValidator('param', type({ mock_uid: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/mocks/:mock_uid/unpublish',
    sValidator('param', type({ mock_uid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
