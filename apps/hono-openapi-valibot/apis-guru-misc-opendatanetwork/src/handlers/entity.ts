import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.partial(
        v.object({
          entity_id: v.string(),
          entity_name: v.string(),
          entity_type: v.string(),
          app_token: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-app-token': v.string() }))),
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
    validator('param', v.object({ relation: v.picklist(['parent', 'child', 'sibling', 'peer']) })),
    validator(
      'query',
      v.object({
        entity_id: v.string(),
        variable_id: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        app_token: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-app-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
