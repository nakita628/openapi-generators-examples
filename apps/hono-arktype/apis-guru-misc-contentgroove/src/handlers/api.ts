import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/v1/clips',
    sValidator(
      'query',
      type({
        'filter?': type({}),
        'page?': type({}),
        'sort?':
          "'created_at' | '-created_at' | 'original_created_at' | '-original_created_at' | 'name' | '-name'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clips',
    sValidator(
      'json',
      type({
        data: type({
          attributes: type({
            end_time: 'number',
            media_id: 'string',
            name: 'string',
            start_time: 'number',
          }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/clips/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/clips/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        data: type({
          attributes: type({ 'end_time?': 'number', 'name?': 'string', 'start_time?': 'number' }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/clips/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/direct_uploads', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/medias',
    sValidator(
      'query',
      type({
        'filter?': type({}),
        'page?': type({}),
        'sort?':
          "'created_at' | '-created_at' | 'original_created_at' | '-original_created_at' | 'name' | '-name'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/medias',
    sValidator(
      'json',
      type({
        data: type({
          attributes: type({
            'description?': 'string',
            'name?': 'string',
            'source_url?': 'string',
            'upload_id?': 'string',
          }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/medias/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/medias/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({ data: type({ attributes: type({ 'description?': 'string', 'name?': 'string' }) }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/medias/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/webhook_subscriptions',
    sValidator(
      'query',
      type({
        'filter?': type({}),
        'sort?':
          "'created_at' | '-created_at' | 'original_created_at' | '-original_created_at' | 'name' | '-name'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhook_subscriptions',
    sValidator(
      'json',
      type({
        data: type({ attributes: type({ 'subscribed_events?': 'unknown[]', url: 'string' }) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/webhook_subscriptions/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/webhook_subscriptions/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
