import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const entityHandler = new Hono()
  .get(
    '/entity/v1',
    describeRoute({
      description: '',
      operationId: 'Get Entities',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    entities: [{ id: '0400000US53', name: 'Washington', type: 'region.state' }],
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Entities',
      tags: [],
    }),
    validator(
      'query',
      type({
        'entity_id?': 'string',
        'entity_name?': 'string',
        'entity_type?': 'string',
        'app_token?': 'string',
      }),
    ),
    validator('header', type({ 'x-app-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entity/v1/:relation',
    describeRoute({
      description: '',
      operationId: 'Find the relatives of an entity',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    relatives: [
                      {
                        entities: [
                          { id: '0300000US9', name: 'Pacific Division', type: 'region.division' },
                        ],
                        type: 'region.division',
                      },
                    ],
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Find the relatives of an entity',
      tags: [],
    }),
    validator('param', type({ relation: "'parent' | 'child' | 'sibling' | 'peer'" })),
    validator(
      'query',
      type({
        entity_id: 'string',
        'variable_id?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'app_token?': 'string',
      }),
    ),
    validator('header', type({ 'x-app-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
