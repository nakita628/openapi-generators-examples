import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const interactHandler = new Hono()
  .get('/interact', sValidator('query', type({ 'status?': "'active' | 'destroyed'" })), (c) => { throw new Error('Not implemented') })
  .post(
    '/interact',
    sValidator(
      'json',
      type({
        'ttl?': type('number.integer >= 30 & number.integer <= 3600').describe(
          'Total time-to-live in seconds for the interact session',
        ),
        'activityTtl?': type('number.integer >= 10 & number.integer <= 3600').describe(
          'Time in seconds before the session is destroyed due to inactivity',
        ),
        'streamWebView?': type('boolean').describe('Whether to stream a live view of the browser'),
        'blockAds?': type('boolean').describe(
          "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
        ),
        'profile?': type({
          name: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
            .describe('A name for the profile. Sessions with the same name share storage.'),
          'saveChanges?': type('boolean').describe(
            'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
          ),
        }).describe(
          'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
        ),
        'location?': type({
          country: type('string').describe(
            'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
          ),
          '+': 'reject',
        }).describe(
          "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/interact/:sessionId/execute',
    sValidator('param', type({ sessionId: 'string' })),
    sValidator(
      'json',
      type({
        code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
          )
          .describe('Code to execute in the browser sandbox'),
        'language?': type("'python' | 'node' | 'bash'").describe(
          'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
        ),
        'timeout?': type('number.integer >= 1 & number.integer <= 300').describe(
          'Execution timeout in seconds',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/interact/:sessionId', sValidator('param', type({ sessionId: 'string' })), (c) => { throw new Error('Not implemented') })
