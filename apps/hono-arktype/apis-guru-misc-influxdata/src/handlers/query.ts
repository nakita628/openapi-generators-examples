import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { InfluxQLQuerySchema, LanguageRequestSchema, QuerySchema } from '../components'

export const queryHandler = new Hono()
  .post(
    '/query',
    sValidator('query', type({ 'org?': 'string', 'orgID?': 'string' })),
    sValidator(
      'header',
      type({
        'zap-trace-span?': 'string',
        'accept-encoding?': type("'gzip' | 'identity'").describe(
          'Specifies that the query response in the body should be encoded with gzip or not encoded with identity.',
        ),
        'content-type?': "'application/json' | 'application/vnd.flux'",
      }),
    ),
    sValidator('json', type(QuerySchema).or(InfluxQLQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/analyze',
    sValidator(
      'header',
      type({ 'zap-trace-span?': 'string', 'content-type?': "'application/json'" }),
    ),
    sValidator('json', QuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/ast',
    sValidator(
      'header',
      type({ 'zap-trace-span?': 'string', 'content-type?': "'application/json'" }),
    ),
    sValidator('json', LanguageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/query/suggestions', sValidator('header', type({ 'zap-trace-span?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/query/suggestions/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
