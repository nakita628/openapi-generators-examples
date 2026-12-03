import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SpaceOneMenusResponse } from '../components'

export const menusHandler = new Hono()
  .get(
    '/menus',
    describeRoute({
      description: 'Returns predefined entries',
      responses: { '200': SpaceOneMenusResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/menus/:menuId/documents',
    describeRoute({
      description: 'add a document to the target menuId',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Report?': type({}) })) } },
          description: 'Report of upload',
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot', 'box', 'hub'] }],
    }),
    validator('param', type({ menuId: 'string' })),
    validator(
      'json',
      type({
        'Author?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: 'string',
      }),
    ),
    validator(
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
