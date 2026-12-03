import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const interactHandler = new Hono()
  .get(
    '/interact',
    sValidator('query', z.object({ status: z.enum(['active', 'destroyed']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/interact',
    sValidator(
      'json',
      z.object({
        ttl: z
          .int()
          .min(30)
          .max(3600)
          .default(300)
          .meta({ description: 'Total time-to-live in seconds for the interact session' })
          .exactOptional(),
        activityTtl: z
          .int()
          .min(10)
          .max(3600)
          .meta({
            description: 'Time in seconds before the session is destroyed due to inactivity',
          })
          .exactOptional(),
        streamWebView: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to stream a live view of the browser' })
          .exactOptional(),
        blockAds: z
          .boolean()
          .default(true)
          .meta({
            description:
              "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
          })
          .exactOptional(),
        profile: z
          .object({
            name: z
              .string()
              .min(1)
              .max(128)
              .meta({
                description: 'A name for the profile. Sessions with the same name share storage.',
              }),
            saveChanges: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
          })
          .exactOptional(),
        location: z
          .strictObject({
            country: z
              .string()
              .meta({
                description:
                  'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
                examples: ['GB'],
              }),
          })
          .meta({
            description:
              "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/interact/:sessionId/execute',
    sValidator('param', z.object({ sessionId: z.string() })),
    sValidator(
      'json',
      z.object({
        code: z
          .string()
          .min(1)
          .max(100000)
          .meta({ description: 'Code to execute in the browser sandbox' }),
        language: z
          .enum(['python', 'node', 'bash'])
          .default('node')
          .meta({
            description:
              'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
          })
          .exactOptional(),
        timeout: z
          .int()
          .min(1)
          .max(300)
          .meta({ description: 'Execution timeout in seconds' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/interact/:sessionId',
    sValidator('param', z.object({ sessionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
