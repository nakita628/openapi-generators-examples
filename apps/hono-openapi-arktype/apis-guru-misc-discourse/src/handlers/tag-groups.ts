import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const tagGroupsHandler = new Hono()
  .get(
    '/tag_groups/:id.json',
    describeRoute({
      operationId: 'getTagGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'tag_group?': type({
                    'id?': 'number.integer',
                    'name?': 'string',
                    'one_per_topic?': 'boolean',
                    'parent_tag_name?': 'unknown[]',
                    'permissions?': type({ 'everyone?': 'number.integer' }),
                    'tag_names?': 'unknown[]',
                  }),
                }),
              ),
            },
          },
          description: 'notifications',
        },
      },
      summary: 'Get a single tag group',
      tags: ['Tags'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tag_groups/:id.json',
    describeRoute({
      operationId: 'updateTagGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'success?': 'string',
                  'tag_group?': type({
                    'id?': 'number.integer',
                    'name?': 'string',
                    'one_per_topic?': 'boolean',
                    'parent_tag_name?': 'unknown[]',
                    'permissions?': type({ 'everyone?': 'number.integer' }),
                    'tag_names?': 'unknown[]',
                  }),
                }),
              ),
            },
          },
          description: 'Tag group updated',
        },
      },
      summary: 'Update tag group',
      tags: ['Tags'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
