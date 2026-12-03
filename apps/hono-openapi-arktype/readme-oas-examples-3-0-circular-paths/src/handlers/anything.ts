import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OffsetSchema, SalesLineSchema } from '../components'

export const anythingHandler = new Hono()
  .get(
    '/anything',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'dateTime?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'offsetAfter?': OffsetSchema,
                  'offsetBefore?': OffsetSchema,
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything',
    describeRoute({
      description:
        'This operation is different because it has a circular ref array as a parameter and in its response, but not its request body.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(SalesLineSchema).array()) } },
        },
        '201': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SalesLineSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'content?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'stock?': type({
                'test_param?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(SalesLineSchema).array(),
                ),
              }),
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator('json', type({ 'circular?': OffsetSchema })),
    (c) => { throw new Error('Not implemented') },
  )
