import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const interactHandler = new Hono()
  .get(
    '/interact',
    sValidator('query', v.partial(v.object({ status: v.picklist(['active', 'destroyed']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/interact',
    sValidator(
      'json',
      v.object({
        ttl: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(3600)), 300),
          v.description('Total time-to-live in seconds for the interact session'),
        ),
        activityTtl: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(3600)),
            v.description('Time in seconds before the session is destroyed due to inactivity'),
          ),
        ),
        streamWebView: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to stream a live view of the browser'),
        ),
        blockAds: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.object({
              name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
                v.description('A name for the profile. Sessions with the same name share storage.'),
              ),
              saveChanges: v.pipe(
                v.optional(v.boolean(), true),
                v.description(
                  'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
                ),
              ),
            }),
            v.description(
              'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.strictObject({
              country: v.pipe(
                v.string(),
                v.description(
                  'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
                ),
                v.metadata({ examples: ['GB'] }),
              ),
            }),
            v.description(
              "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/interact/:sessionId/execute',
    sValidator('param', v.object({ sessionId: v.string() })),
    sValidator(
      'json',
      v.object({
        code: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
          v.description('Code to execute in the browser sandbox'),
        ),
        language: v.pipe(
          v.optional(v.picklist(['python', 'node', 'bash']), 'node'),
          v.description(
            'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300)),
            v.description('Execution timeout in seconds'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/interact/:sessionId',
    sValidator('param', v.object({ sessionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
