import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v8Handler = new Hono()
  .post(
    '/v8/artifacts',
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator('json', type({ hashes: type('string[]').describe('artifact hashes') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v8/artifacts/events',
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'header',
      type({
        'x-artifact-client-ci?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The continuous integration or delivery environment where this artifact is downloaded.',
          ),
        'x-artifact-client-interactive?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1')
          .describe('1 if the client is an interactive shell. Otherwise 0'),
      }),
    ),
    sValidator(
      'json',
      type(
        type({
          'duration?': type('number').describe(
            'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
          ),
          event: type("'HIT' | 'MISS'").describe(
            'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
          ),
          hash: type('string').describe('The artifact hash'),
          sessionId: type('string').describe(
            'A UUID (universally unique identifer) for the session that generated this event.',
          ),
          source: type("'LOCAL' | 'REMOTE'").describe(
            "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
          ),
          '+': 'reject',
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v8/artifacts/status', sValidator('query', type({ 'teamId?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v8/artifacts/:hash',
    sValidator('param', type({ hash: type('string').describe('The artifact hash') })),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'header',
      type({
        'x-artifact-client-ci?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The continuous integration or delivery environment where this artifact is downloaded.',
          ),
        'x-artifact-client-interactive?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1')
          .describe('1 if the client is an interactive shell. Otherwise 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v8/artifacts/:hash',
    sValidator('param', type({ hash: type('string').describe('The artifact hash') })),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'header',
      type({
        'content-length': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The artifact size in bytes'),
        'x-artifact-duration?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The time taken to generate the uploaded artifact in milliseconds.'),
        'x-artifact-client-ci?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The continuous integration or delivery environment where this artifact was generated.',
          ),
        'x-artifact-client-interactive?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1')
          .describe('1 if the client is an interactive shell. Otherwise 0'),
        'x-artifact-tag?': type('string')
          .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
          .describe(
            'The base64 encoded tag for this artifact. The value is sent back to clients when the artifact is downloaded as the header `x-artifact-tag`',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v8/artifacts/:hash',
    sValidator('param', type({ hash: type('string').describe('The artifact hash') })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
