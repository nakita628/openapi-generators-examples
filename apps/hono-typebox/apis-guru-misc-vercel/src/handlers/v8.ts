import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v8Handler = new Hono()
  .post(
    '/v8/artifacts',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({ hashes: Type.Array(Type.String(), { description: 'artifact hashes' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v8/artifacts/events',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-artifact-client-ci': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'The continuous integration or delivery environment where this artifact is downloaded.',
            examples: ['VERCEL'],
          }),
        ),
        'x-artifact-client-interactive': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1,
              () => 'must be <= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object(
          {
            duration: Type.Optional(
              Type.Number({
                description:
                  'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
                examples: [400],
              }),
            ),
            event: Type.Union([Type.Literal('HIT'), Type.Literal('MISS')], {
              description:
                'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
            }),
            hash: Type.String({
              description: 'The artifact hash',
              examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
            }),
            sessionId: Type.String({
              description:
                'A UUID (universally unique identifer) for the session that generated this event.',
            }),
            source: Type.Union([Type.Literal('LOCAL'), Type.Literal('REMOTE')], {
              description:
                "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
            }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v8/artifacts/status',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v8/artifacts/:hash',
    tbValidator(
      'param',
      Type.Object({
        hash: Type.String({
          description: 'The artifact hash',
          examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-artifact-client-ci': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'The continuous integration or delivery environment where this artifact is downloaded.',
            examples: ['VERCEL'],
          }),
        ),
        'x-artifact-client-interactive': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1,
              () => 'must be <= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v8/artifacts/:hash',
    tbValidator(
      'param',
      Type.Object({
        hash: Type.String({
          description: 'The artifact hash',
          examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'content-length': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'x-artifact-duration': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'x-artifact-client-ci': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'The continuous integration or delivery environment where this artifact was generated.',
            examples: ['VERCEL'],
          }),
        ),
        'x-artifact-client-interactive': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1,
              () => 'must be <= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'x-artifact-tag': Type.Optional(
          Type.String({
            maxLength: 600,
            description:
              'The base64 encoded tag for this artifact. The value is sent back to clients when the artifact is downloaded as the header `x-artifact-tag`',
            examples: ['Tc0BmHvJYMIYJ62/zx87YqO0Flxk+5Ovip25NY825CQ='],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v8/artifacts/:hash',
    tbValidator(
      'param',
      Type.Object({
        hash: Type.String({
          description: 'The artifact hash',
          examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
