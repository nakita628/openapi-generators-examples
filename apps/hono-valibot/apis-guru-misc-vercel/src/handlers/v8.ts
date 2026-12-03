import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v8Handler = new Hono()
  .post(
    '/v8/artifacts',
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.object({ hashes: v.pipe(v.array(v.string()), v.description('artifact hashes')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v8/artifacts/events',
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-artifact-client-ci': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'The continuous integration or delivery environment where this artifact is downloaded.',
            ),
            v.metadata({ examples: ['VERCEL'] }),
          ),
          'x-artifact-client-interactive': v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1),
            ),
            v.description('1 if the client is an interactive shell. Otherwise 0'),
            v.metadata({ examples: [0] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.array(
        v.strictObject({
          duration: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
              ),
              v.metadata({ examples: [400] }),
            ),
          ),
          event: v.pipe(
            v.picklist(['HIT', 'MISS']),
            v.description(
              'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
            ),
          ),
          hash: v.pipe(
            v.string(),
            v.description('The artifact hash'),
            v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
          ),
          sessionId: v.pipe(
            v.string(),
            v.description(
              'A UUID (universally unique identifer) for the session that generated this event.',
            ),
          ),
          source: v.pipe(
            v.picklist(['LOCAL', 'REMOTE']),
            v.description(
              "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v8/artifacts/status',
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v8/artifacts/:hash',
    sValidator(
      'param',
      v.object({
        hash: v.pipe(
          v.string(),
          v.description('The artifact hash'),
          v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-artifact-client-ci': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'The continuous integration or delivery environment where this artifact is downloaded.',
            ),
            v.metadata({ examples: ['VERCEL'] }),
          ),
          'x-artifact-client-interactive': v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1),
            ),
            v.description('1 if the client is an interactive shell. Otherwise 0'),
            v.metadata({ examples: [0] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v8/artifacts/:hash',
    sValidator(
      'param',
      v.object({
        hash: v.pipe(
          v.string(),
          v.description('The artifact hash'),
          v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'header',
      v.object({
        'content-length': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The artifact size in bytes'),
        ),
        'x-artifact-duration': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The time taken to generate the uploaded artifact in milliseconds.'),
            v.metadata({ examples: [400] }),
          ),
        ),
        'x-artifact-client-ci': v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'The continuous integration or delivery environment where this artifact was generated.',
            ),
            v.metadata({ examples: ['VERCEL'] }),
          ),
        ),
        'x-artifact-client-interactive': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1),
            ),
            v.description('1 if the client is an interactive shell. Otherwise 0'),
            v.metadata({ examples: [0] }),
          ),
        ),
        'x-artifact-tag': v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(600)),
            v.description(
              'The base64 encoded tag for this artifact. The value is sent back to clients when the artifact is downloaded as the header `x-artifact-tag`',
            ),
            v.metadata({ examples: ['Tc0BmHvJYMIYJ62/zx87YqO0Flxk+5Ovip25NY825CQ='] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v8/artifacts/:hash',
    sValidator(
      'param',
      v.object({
        hash: v.pipe(
          v.string(),
          v.description('The artifact hash'),
          v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
