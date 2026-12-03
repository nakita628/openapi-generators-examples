import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const tagGroupsJsonHandler = new Hono()
  .get(
    '/tag_groups.json',
    describeRoute({
      operationId: 'listTagGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'tag_groups?': type(
                    type({
                      'id?': 'number.integer',
                      'name?': 'string',
                      'one_per_topic?': 'boolean',
                      'parent_tag_name?': 'unknown[]',
                      'permissions?': type({ 'staff?': 'number.integer' }),
                      'tag_names?': 'unknown[]',
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: 'tags',
        },
      },
      summary: 'Get a list of tag groups',
      tags: ['Tags'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tag_groups.json',
    describeRoute({
      operationId: 'createTagGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  tag_group: type({
                    id: 'number.integer',
                    name: 'string',
                    one_per_topic: 'boolean',
                    parent_tag_name: 'unknown[]',
                    permissions: type({}),
                    tag_names: 'unknown[]',
                  }),
                  '+': 'reject',
                }),
              ),
            },
          },
          description: 'tag group created',
        },
      },
      summary: 'Creates a tag group',
      tags: ['Tags'],
    }),
    validator('json', type({ name: 'string', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
