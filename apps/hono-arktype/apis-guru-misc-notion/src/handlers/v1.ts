import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get(
    '/v1/blocks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'notion-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/blocks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'notion-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/blocks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'notion-version?': 'string' })),
    sValidator(
      'json',
      type({
        'paragraph?': type({
          'rich_text?': type(
            type({ 'text?': type({ 'content?': 'string' }), 'type?': 'string' }),
          ).array(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/blocks/:id/children',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'page_size?': 'string' })),
    sValidator('header', type({ 'notion-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/blocks/:id/children',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'notion-version?': 'string' })),
    sValidator(
      'json',
      type({
        'children?': type(
          type({
            'heading_2?': type({
              'text?': type(
                type({ 'text?': type({ 'content?': 'string' }), 'type?': 'string' }),
              ).array(),
            }),
            'object?': 'string',
            'paragraph?': type({
              'rich_text?': type(
                type({
                  'text?': type({ 'content?': 'string', 'link?': type({ 'url?': 'string' }) }),
                  'type?': 'string',
                }),
              ).array(),
            }),
            'type?': 'string',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/comments',
    sValidator('query', type({ 'block_id?': 'string', 'page_size?': 'string' })),
    sValidator('header', type({ 'notion-version?': 'string' })),
    sValidator('form', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/databases/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'notion-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/databases/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'notion-version?': 'string' })),
    sValidator(
      'json',
      type({
        'properties?': type({ 'Wine Pairing?': type({ 'rich_text?': type({}) }) }),
        'title?': type(type({ 'text?': type({ 'content?': 'string' }) })).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/databases/:id/query',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'notion-version?': 'string' })),
    sValidator(
      'json',
      type({
        'filter?': type({ 'property?': 'string', 'select?': type({ 'equals?': 'string' }) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pages/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'notion-version?': 'string', '?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/pages/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'notion-version?': 'string' })),
    sValidator(
      'json',
      type({
        'properties?': type({ 'Status?': type({ 'select?': type({ 'name?': 'string' }) }) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pages/:page_id/properties/:property_id',
    sValidator('param', type({ page_id: 'string', property_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'notion-version?': 'string' })),
    sValidator('form', type({})),
    (c) => { throw new Error('Not implemented') },
  )
