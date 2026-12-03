import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v8Handler = new Hono()
  .post(
    '/v8/artifacts/events',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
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
            sessionId: Type.String({
              description:
                'A UUID (universally unique identifer) for the session that generated this event.',
            }),
            source: Type.Union([Type.Literal('LOCAL'), Type.Literal('REMOTE')], {
              description:
                "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
            }),
            event: Type.Union([Type.Literal('HIT'), Type.Literal('MISS')], {
              description:
                'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
            }),
            hash: Type.String({
              description: 'The artifact hash',
              examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
            }),
            duration: Type.Optional(
              Type.Number({
                description:
                  'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
                examples: [400],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v8/artifacts/status',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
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
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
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
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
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
        'x-artifact-sha': Type.Optional(
          Type.String({
            maxLength: 200,
            description: 'The SHA of the source control revision that generated this artifact.',
          }),
        ),
        'x-artifact-dirty-hash': Type.Optional(
          Type.String({
            maxLength: 200,
            description:
              'A hash representing uncommitted changes in the working directory when this artifact was generated.',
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
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v8/artifacts',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        hashes: Type.Array(Type.String(), {
          description: 'artifact hashes',
          examples: [['12HKQaOmR5t5Uy6vdcQsNIiZgHGB', '34HKQaOmR5t5Uy6vasdasdasdasd']],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v8/artifacts',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v8/certs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'The cert id' }) })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v8/certs/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The cert id to remove' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v8/certs',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v8/certs',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          ca: Type.String({ description: 'The certificate authority' }),
          key: Type.String({ description: 'The certificate key' }),
          cert: Type.String({ description: 'The certificate' }),
          skipValidation: Type.Optional(
            Type.Boolean({ description: 'Skip validation of the certificate' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v8/certs',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        cns: Type.Optional(
          Type.Array(Type.String(), {
            description: 'The common names the cert should be issued for',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v8/deployments/:id/files/:fileId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ description: 'The unique deployment identifier' }),
        fileId: Type.String({ description: 'The unique file identifier' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        path: Type.Optional(
          Type.String({ description: 'Path to the file to fetch (only for Git deployments)' }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
