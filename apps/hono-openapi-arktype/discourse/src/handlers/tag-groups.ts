import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const tagGroupsHandler = new Hono()
  .get(
    '/tag_groups/:id.json',
    describeRoute({
      summary: 'Get a single tag group',
      tags: ['Tags'],
      operationId: 'getTagGroup',
      responses: {
        '200': {
          description: 'notifications',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'tag_group?': type({
                    'id?': 'number.integer',
                    'name?': 'string',
                    'tag_names?': 'unknown[]',
                    'parent_tag_name?': 'unknown[]',
                    'one_per_topic?': 'boolean',
                    'permissions?': type({ 'everyone?': 'number.integer' }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tag_groups/:id.json',
    describeRoute({
      summary: 'Update tag group',
      tags: ['Tags'],
      operationId: 'updateTagGroup',
      responses: {
        '200': {
          description: 'Tag group updated',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'success?': 'string',
                  'tag_group?': type({
                    'id?': 'number.integer',
                    'name?': 'string',
                    'tag_names?': 'unknown[]',
                    'parent_tag_name?': 'unknown[]',
                    'one_per_topic?': 'boolean',
                    'permissions?': type({ 'everyone?': 'number.integer' }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
