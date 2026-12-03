import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const interactHandler = new Hono()
  .get(
    '/interact',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('destroyed')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/interact',
    tbValidator(
      'json',
      Type.Object({
        ttl: Type.Optional(
          Type.Integer({
            minimum: 30,
            maximum: 3600,
            description: 'Total time-to-live in seconds for the interact session',
            default: 300,
          }),
        ),
        activityTtl: Type.Optional(
          Type.Integer({
            minimum: 10,
            maximum: 3600,
            description: 'Time in seconds before the session is destroyed due to inactivity',
          }),
        ),
        streamWebView: Type.Optional(
          Type.Boolean({
            description: 'Whether to stream a live view of the browser',
            default: true,
          }),
        ),
        blockAds: Type.Optional(
          Type.Boolean({
            description:
              "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
            default: true,
          }),
        ),
        profile: Type.Optional(
          Type.Object(
            {
              name: Type.String({
                minLength: 1,
                maxLength: 128,
                description: 'A name for the profile. Sessions with the same name share storage.',
              }),
              saveChanges: Type.Optional(
                Type.Boolean({
                  description:
                    'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
                  default: true,
                }),
              ),
            },
            {
              description:
                'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
            },
          ),
        ),
        location: Type.Optional(
          Type.Object(
            {
              country: Type.String({
                description:
                  'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
                examples: ['GB'],
              }),
            },
            {
              additionalProperties: false,
              description:
                "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/interact/:sessionId/execute',
    tbValidator('param', Type.Object({ sessionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        code: Type.String({
          minLength: 1,
          maxLength: 100000,
          description: 'Code to execute in the browser sandbox',
        }),
        language: Type.Optional(
          Type.Union([Type.Literal('python'), Type.Literal('node'), Type.Literal('bash')], {
            description:
              'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
            default: 'node',
          }),
        ),
        timeout: Type.Optional(
          Type.Integer({ minimum: 1, maximum: 300, description: 'Execution timeout in seconds' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/interact/:sessionId',
    tbValidator('param', Type.Object({ sessionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
