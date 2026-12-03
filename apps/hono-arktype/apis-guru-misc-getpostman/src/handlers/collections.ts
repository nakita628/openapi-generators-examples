import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections',
    sValidator(
      'json',
      type({
        'collection?': type({
          'info?': type({ 'description?': 'string', 'name?': 'string', 'schema?': 'string' }),
          'item?': type(
            type({
              'item?': type(
                type({
                  'name?': 'string',
                  'request?': type({
                    'body?': type({ 'mode?': 'string', 'raw?': 'string' }),
                    'description?': 'string',
                    'header?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
                    'method?': 'string',
                    'url?': 'string',
                  }),
                }),
              ).array(),
              'name?': 'string',
            }),
          ).array(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/fork/:collection_uid',
    sValidator('param', type({ collection_uid: 'string' })),
    sValidator('query', type({ 'workspace?': 'string' })),
    sValidator('json', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/merge',
    sValidator(
      'json',
      type({ 'destination?': 'string', 'source?': 'string', 'strategy?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_uid',
    sValidator('param', type({ collection_uid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection_uid',
    sValidator('param', type({ collection_uid: 'string' })),
    sValidator(
      'json',
      type({
        'collection?': type({
          'info?': type({
            '_postman_id?': 'string',
            'description?': 'string',
            'name?': 'string',
            'schema?': 'string',
          }),
          'item?': type(
            type({
              'item?': type(
                type({
                  'name?': 'string',
                  'request?': type({
                    'body?': type({ 'mode?': 'string', 'raw?': 'string' }),
                    'description?': 'string',
                    'header?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
                    'method?': 'string',
                    'url?': 'string',
                  }),
                }),
              ).array(),
              'name?': 'string',
            }),
          ).array(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_uid',
    sValidator('param', type({ collection_uid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
