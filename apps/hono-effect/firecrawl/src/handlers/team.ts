import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const teamHandler = new Hono()
  .get('/team/credit-usage', (c) => { throw new Error('Not implemented') })
  .get(
    '/team/credit-usage/historical',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          byApiKey: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/team/token-usage', (c) => { throw new Error('Not implemented') })
  .get(
    '/team/token-usage/historical',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          byApiKey: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/team/queue-status', (c) => { throw new Error('Not implemented') })
  .get(
    '/team/activity',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint: Schema.optionalKey(
            Schema.Literals([
              'scrape',
              'crawl',
              'batch_scrape',
              'search',
              'extract',
              'llmstxt',
              'deep_research',
              'map',
              'agent',
              'browser',
              'interact',
            ]),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/team/threat-protection', (c) => { throw new Error('Not implemented') })
  .put(
    '/team/threat-protection',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.Literals(['off', 'normal']).annotate({
            description:
              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
            jsonSchemaExamples: ['normal'],
          }),
          riskScoreThreshold: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
              jsonSchemaExamples: [75],
            }),
          ),
          blacklist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
              jsonSchemaExamples: [['*.risky.example']],
            }),
          ),
          whitelist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Exact domains or globs always allowed. Wins over every other rule.',
              jsonSchemaExamples: [['*.trusted.example']],
            }),
          ),
          blockedTlds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Top-level domains to block outright, lowercase without a leading dot.',
              jsonSchemaExamples: [['zip']],
            }),
          ),
          failurePolicy: Schema.optionalKey(
            Schema.Literals(['open', 'closed']).annotate({
              description:
                'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
              jsonSchemaExamples: ['closed'],
            }),
          ),
          allowRequestOverrides: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
