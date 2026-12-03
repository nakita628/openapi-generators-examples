import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthConnectionsHandler = new Hono()
  .get(
    '/oauth_connections',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth_connections/:oauth_connection_id',
    sValidator(
      'param',
      v.object({
        oauth_connection_id: v.pipe(
          v.string(),
          v.description('The identifier of the OAuth Connection.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
