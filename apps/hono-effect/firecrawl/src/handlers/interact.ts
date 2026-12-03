import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const interactHandler = new Hono()
  .get(
    '/interact',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.optionalKey(Schema.Literals(['active', 'destroyed'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/interact',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ttl: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(30),
            Schema.isLessThanOrEqualTo(3600),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
            .annotate({ description: 'Total time-to-live in seconds for the interact session' }),
          activityTtl: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(3600),
            ).annotate({
              description: 'Time in seconds before the session is destroyed due to inactivity',
            }),
          ),
          streamWebView: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether to stream a live view of the browser' }),
          blockAds: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
          }),
          profile: Schema.Struct({
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description: 'A name for the profile. Sessions with the same name share storage.',
            }),
            saveChanges: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({
              description:
                'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
            }),
          }).annotate({
            description:
              'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
          }),
          location: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                country: Schema.String.annotate({
                  description:
                    'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
                  jsonSchemaExamples: ['GB'],
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['country'].includes(key)),
                ),
              )
              .annotate({
                description:
                  "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/interact/:sessionId/execute',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100000, {
              expected: 'a string of at most 100000 characters',
            }),
          ).annotate({ description: 'Code to execute in the browser sandbox' }),
          language: Schema.Literals(['python', 'node', 'bash'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('node')))
            .annotate({
              description:
                'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
            }),
          timeout: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(300),
            ).annotate({ description: 'Execution timeout in seconds' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/interact/:sessionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
