import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        entity_id: z.string().exactOptional(),
        entity_name: z.string().exactOptional(),
        entity_type: z.string().exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-app-token': z.string().exactOptional() })),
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
    validator('param', z.object({ relation: z.enum(['parent', 'child', 'sibling', 'peer']) })),
    validator(
      'query',
      z.object({
        entity_id: z.string(),
        variable_id: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10)
          .exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-app-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
