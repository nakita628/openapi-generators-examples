import { t, type UnwrapSchema } from 'elysia'

export const V8Model = {
  artifactQueryQuery: t.Object({ teamId: t.Optional(t.String()) }),
  artifactQueryBody: t.Object({ hashes: t.Array(t.String(), { description: 'artifact hashes' }) }),
  artifactQueryResponse200: t.Record(
    t.String(),
    t.Union([
      t.Object({ size: t.Number(), tag: t.Optional(t.String()), taskDurationMs: t.Number() }),
      t.Object({ message: t.String(), name: t.String(), stack: t.Optional(t.String()) }),
    ]),
  ),
  recordEventsQuery: t.Object({ teamId: t.Optional(t.String()) }),
  recordEventsHeaders: t.Object({
    'x-artifact-client-ci': t.Optional(
      t.String({
        maxLength: 50,
        examples: ['VERCEL'],
        description:
          'The continuous integration or delivery environment where this artifact is downloaded.',
      }),
    ),
    'x-artifact-client-interactive': t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1,
        examples: [0],
        description: '1 if the client is an interactive shell. Otherwise 0',
      }),
    ),
  }),
  recordEventsBody: t.Array(
    t.Object(
      {
        duration: t.Optional(
          t.Number({
            examples: [400],
            description:
              'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
          }),
        ),
        event: t.UnionEnum(['HIT', 'MISS'], {
          description:
            'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
          default: undefined,
        }),
        hash: t.String({
          examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          description: 'The artifact hash',
        }),
        sessionId: t.String({
          description:
            'A UUID (universally unique identifer) for the session that generated this event.',
        }),
        source: t.UnionEnum(['LOCAL', 'REMOTE'], {
          description:
            "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
          default: undefined,
        }),
      },
      { additionalProperties: false },
    ),
  ),
  statusQuery: t.Object({ teamId: t.Optional(t.String()) }),
  statusResponse200: t.Object({
    status: t.UnionEnum(['disabled', 'enabled', 'over_limit', 'paused'], { default: undefined }),
  }),
  downloadArtifactParams: t.Object({
    hash: t.String({
      examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
      description: 'The artifact hash',
    }),
  }),
  downloadArtifactQuery: t.Object({ teamId: t.Optional(t.String()) }),
  downloadArtifactHeaders: t.Object({
    'x-artifact-client-ci': t.Optional(
      t.String({
        maxLength: 50,
        examples: ['VERCEL'],
        description:
          'The continuous integration or delivery environment where this artifact is downloaded.',
      }),
    ),
    'x-artifact-client-interactive': t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1,
        examples: [0],
        description: '1 if the client is an interactive shell. Otherwise 0',
      }),
    ),
  }),
  downloadArtifactResponse200: t.Unknown(),
  uploadArtifactParams: t.Object({
    hash: t.String({
      examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
      description: 'The artifact hash',
    }),
  }),
  uploadArtifactQuery: t.Object({ teamId: t.Optional(t.String()) }),
  uploadArtifactHeaders: t.Object({
    'content-length': t.Number({ description: 'The artifact size in bytes' }),
    'x-artifact-duration': t.Optional(
      t.Number({
        examples: [400],
        description: 'The time taken to generate the uploaded artifact in milliseconds.',
      }),
    ),
    'x-artifact-client-ci': t.Optional(
      t.String({
        maxLength: 50,
        examples: ['VERCEL'],
        description:
          'The continuous integration or delivery environment where this artifact was generated.',
      }),
    ),
    'x-artifact-client-interactive': t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1,
        examples: [0],
        description: '1 if the client is an interactive shell. Otherwise 0',
      }),
    ),
    'x-artifact-tag': t.Optional(
      t.String({
        maxLength: 600,
        examples: ['Tc0BmHvJYMIYJ62/zx87YqO0Flxk+5Ovip25NY825CQ='],
        description:
          'The base64 encoded tag for this artifact. The value is sent back to clients when the artifact is downloaded as the header `x-artifact-tag`',
      }),
    ),
  }),
  uploadArtifactBody: t.Unknown(),
  uploadArtifactResponse202: t.Object({
    urls: t.Array(t.String(), {
      examples: [['https://api.vercel.com/v2/now/artifact/12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
      description: 'Array of URLs where the artifact was updated',
    }),
  }),
  artifactExistsParams: t.Object({
    hash: t.String({
      examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
      description: 'The artifact hash',
    }),
  }),
  artifactExistsQuery: t.Object({ teamId: t.Optional(t.String()) }),
} as const

export type V8Model = { [k in keyof typeof V8Model]: UnwrapSchema<(typeof V8Model)[k]> }
