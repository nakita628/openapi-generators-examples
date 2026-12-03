import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v8Handler = new Hono()
  .post(
    '/v8/artifacts',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({ hashes: z.array(z.string()).meta({ description: 'artifact hashes' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v8/artifacts/events',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-artifact-client-ci': z
          .string()
          .max(50)
          .meta({
            description:
              'The continuous integration or delivery environment where this artifact is downloaded.',
            examples: ['VERCEL'],
          })
          .exactOptional(),
        'x-artifact-client-interactive': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1),
          )
          .meta({
            description: '1 if the client is an interactive shell. Otherwise 0',
            examples: [0],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.array(
        z.strictObject({
          duration: z
            .number()
            .meta({
              description:
                'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
              examples: [400],
            })
            .exactOptional(),
          event: z
            .enum(['HIT', 'MISS'])
            .meta({
              description:
                'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
            }),
          hash: z
            .string()
            .meta({ description: 'The artifact hash', examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
          sessionId: z
            .string()
            .meta({
              description:
                'A UUID (universally unique identifer) for the session that generated this event.',
            }),
          source: z
            .enum(['LOCAL', 'REMOTE'])
            .meta({
              description:
                "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v8/artifacts/status',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v8/artifacts/:hash',
    sValidator(
      'param',
      z.object({
        hash: z
          .string()
          .meta({ description: 'The artifact hash', examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-artifact-client-ci': z
          .string()
          .max(50)
          .meta({
            description:
              'The continuous integration or delivery environment where this artifact is downloaded.',
            examples: ['VERCEL'],
          })
          .exactOptional(),
        'x-artifact-client-interactive': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1),
          )
          .meta({
            description: '1 if the client is an interactive shell. Otherwise 0',
            examples: [0],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v8/artifacts/:hash',
    sValidator(
      'param',
      z.object({
        hash: z
          .string()
          .meta({ description: 'The artifact hash', examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'content-length': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'The artifact size in bytes' }),
        'x-artifact-duration': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The time taken to generate the uploaded artifact in milliseconds.',
            examples: [400],
          })
          .exactOptional(),
        'x-artifact-client-ci': z
          .string()
          .max(50)
          .meta({
            description:
              'The continuous integration or delivery environment where this artifact was generated.',
            examples: ['VERCEL'],
          })
          .exactOptional(),
        'x-artifact-client-interactive': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1),
          )
          .meta({
            description: '1 if the client is an interactive shell. Otherwise 0',
            examples: [0],
          })
          .exactOptional(),
        'x-artifact-tag': z
          .string()
          .max(600)
          .meta({
            description:
              'The base64 encoded tag for this artifact. The value is sent back to clients when the artifact is downloaded as the header `x-artifact-tag`',
            examples: ['Tc0BmHvJYMIYJ62/zx87YqO0Flxk+5Ovip25NY825CQ='],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v8/artifacts/:hash',
    sValidator(
      'param',
      z.object({
        hash: z
          .string()
          .meta({ description: 'The artifact hash', examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
