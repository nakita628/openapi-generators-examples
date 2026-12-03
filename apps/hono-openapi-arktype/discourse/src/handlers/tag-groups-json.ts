import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const tagGroupsJsonHandler = new Hono()
  .get(
    '/tag_groups.json',
    describeRoute({
      summary: 'Get a list of tag groups',
      tags: ['Tags'],
      operationId: 'listTagGroups',
      responses: {
        '200': {
          description: 'tags',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  tag_groups: type(
                    type({
                      id: 'number.integer',
                      name: 'string',
                      tags: type(
                        type({
                          id: 'number.integer',
                          name: 'string',
                          slug: 'string',
                          '+': 'reject',
                        }),
                      ).array(),
                      parent_tag: type(
                        type({
                          id: 'number.integer',
                          name: 'string',
                          slug: 'string',
                          '+': 'reject',
                        }),
                      ).array(),
                      one_per_topic: 'boolean',
                      permissions: type({ '[string]': 'number.integer' }),
                      '+': 'reject',
                    }),
                  ).array(),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tag_groups.json',
    describeRoute({
      summary: 'Creates a tag group',
      tags: ['Tags'],
      operationId: 'createTagGroup',
      responses: {
        '200': {
          description: 'tag group created',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  tag_group: type({
                    id: 'number.integer',
                    name: 'string',
                    tags: type(
                      type({ id: 'number.integer', name: 'string', slug: 'string' }),
                    ).array(),
                    parent_tag: type(
                      type({ id: 'number.integer', name: 'string', slug: 'string' }),
                    ).array(),
                    one_per_topic: 'boolean',
                    permissions: type({}),
                  }),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', type({ name: 'string', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
