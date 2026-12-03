import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const domainsHandler = new Hono()
  .get('/domains/:type/:kind/:domain', sValidator('param', type({ domain: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/domains/:type/:kind/:domain',
    sValidator('param', type({ domain: 'string' })),
    sValidator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type({
                  'type?': type("'allow' | 'deny'").describe('String specifying domain type'),
                }),
              ).and(
                type({
                  'kind?': type("'exact' | 'regex'").describe('String specifying domain kind'),
                }),
              ),
            ).and(Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1),
          ).and(Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2),
        ).and(Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3),
      ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:type/:kind/:domain',
    sValidator('param', type({ domain: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/domains/:type/:kind', sValidator('param', type({ kind: "'exact' | 'regex'" })), (c) => { throw new Error('Not implemented') })
  .post(
    '/domains/:type/:kind',
    sValidator('param', type({ kind: "'exact' | 'regex'" })),
    sValidator(
      'json',
      type(
        type(
          type(
            type({
              'domain?': type(type('string').describe('Domain')).or(
                type('string[]').describe('array of domains'),
              ),
            }),
          ).and(
            type({
              'comment?': type('string | null').describe(
                'User-provided free-text comment for this domain',
              ),
            }),
          ),
        ).and(type({ 'groups?': type('number.integer[]').describe('Array of group IDs') })),
      ).and(type({ 'enabled?': type('boolean').describe('Status of domain') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/domains/:type', sValidator('param', type({ type: "'allow' | 'deny'" })), (c) => { throw new Error('Not implemented') })
  .get('/domains', (c) => { throw new Error('Not implemented') })
