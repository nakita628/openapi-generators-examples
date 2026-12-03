import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const clientsHandler = new Hono()
  .get('/clients/:client', sValidator('param', type({ client: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/clients/:client',
    sValidator('param', type({ client: 'string' })),
    sValidator(
      'json',
      type(
        type(Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1).and(
          Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2,
        ),
      ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/clients/:client', sValidator('param', type({ client: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/clients', (c) => { throw new Error('Not implemented') })
  .post(
    '/clients',
    sValidator(
      'json',
      type(
        type(
          type(
            type({
              'client?': type(type('string').describe('client IP / MAC / hostname / interface')).or(
                type('string[]').describe('array of client IPs / MACs / hostnames / interfaces'),
              ),
            }),
          ).and(
            type({
              'comment?': type('string | null').describe(
                'User-provided free-text comment for this client',
              ),
            }),
          ),
        ).and(type({ 'groups?': type('number.integer[]').describe('Array of group IDs') })),
      ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients/_suggestions',
    sValidator(
      'query',
      type({
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
