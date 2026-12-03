import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const teamHandler = new Hono()
  .get('/team/credit-usage', (c) => { throw new Error('Not implemented') })
  .get(
    '/team/credit-usage/historical',
    tbValidator(
      'query',
      Type.Object({
        byApiKey: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/team/token-usage', (c) => { throw new Error('Not implemented') })
  .get(
    '/team/token-usage/historical',
    tbValidator(
      'query',
      Type.Object({
        byApiKey: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/team/queue-status', (c) => { throw new Error('Not implemented') })
  .get(
    '/team/activity',
    tbValidator(
      'query',
      Type.Object({
        endpoint: Type.Optional(
          Type.Union([
            Type.Literal('scrape'),
            Type.Literal('crawl'),
            Type.Literal('batch_scrape'),
            Type.Literal('search'),
            Type.Literal('extract'),
            Type.Literal('llmstxt'),
            Type.Literal('deep_research'),
            Type.Literal('map'),
            Type.Literal('agent'),
            Type.Literal('browser'),
            Type.Literal('interact'),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/team/threat-protection', (c) => { throw new Error('Not implemented') })
  .put(
    '/team/threat-protection',
    tbValidator(
      'json',
      Type.Object({
        mode: Type.Union([Type.Literal('off'), Type.Literal('normal')], {
          description:
            'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
          examples: ['normal'],
        }),
        riskScoreThreshold: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 100,
            description:
              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
            examples: [75],
          }),
        ),
        blacklist: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
            examples: [['*.risky.example']],
          }),
        ),
        whitelist: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Exact domains or globs always allowed. Wins over every other rule.',
            examples: [['*.trusted.example']],
          }),
        ),
        blockedTlds: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Top-level domains to block outright, lowercase without a leading dot.',
            examples: [['zip']],
          }),
        ),
        failurePolicy: Type.Optional(
          Type.Union([Type.Literal('open'), Type.Literal('closed')], {
            description:
              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
            examples: ['closed'],
          }),
        ),
        allowRequestOverrides: Type.Optional(
          Type.Boolean({
            description:
              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
            examples: [true],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
