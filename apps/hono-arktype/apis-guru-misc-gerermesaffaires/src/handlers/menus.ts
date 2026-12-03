import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const menusHandler = new Hono()
  .get('/menus', (c) => { throw new Error('Not implemented') })
  .post(
    '/menus/:menuId/documents',
    sValidator('param', type({ menuId: 'string' })),
    sValidator(
      'json',
      type({
        'Author?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: 'string',
      }),
    ),
    sValidator(
      'form',
      type({
        'Author?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: 'File',
        Title: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
