import { t, type UnwrapSchema } from 'elysia'
import { PaginationSchema } from '../../components/schemas'

export const V8Model = {
  recordEventsQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  recordEventsHeaders: t.Object({
    'x-artifact-client-ci': t.Optional(
      t.String({
        maxLength: 50,
        example: 'VERCEL',
        description:
          'The continuous integration or delivery environment where this artifact is downloaded.',
      }),
    ),
    'x-artifact-client-interactive': t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1,
        example: 0,
        description: '1 if the client is an interactive shell. Otherwise 0',
      }),
    ),
  }),
  recordEventsBody: t.Array(
    t.Object(
      {
        sessionId: t.String({
          description:
            'A UUID (universally unique identifer) for the session that generated this event.',
        }),
        source: t.UnionEnum(['LOCAL', 'REMOTE'], {
          description:
            "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
          default: undefined,
        }),
        event: t.UnionEnum(['HIT', 'MISS'], {
          description:
            'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
          default: undefined,
        }),
        hash: t.String({
          example: '12HKQaOmR5t5Uy6vdcQsNIiZgHGB',
          description: 'The artifact hash',
        }),
        duration: t.Optional(
          t.Number({
            example: 400,
            description:
              'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ),
  statusQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  statusResponse200: t.Union([
    t.Object({ status: t.String() }),
    t.Object({
      status: t.UnionEnum(['disabled', 'enabled', 'over_limit', 'paused'], { default: undefined }),
    }),
    t.Object({
      readOnly: t.Optional(
        t.Union([t.Literal(false), t.Literal(true)], {
          description:
            'Present and `true` when the token can read artifacts but cannot upload them.',
        }),
      ),
      status: t.UnionEnum(['disabled', 'enabled', 'over_limit', 'paused'], { default: undefined }),
    }),
  ]),
  downloadArtifactParams: t.Object({
    hash: t.String({ example: '12HKQaOmR5t5Uy6vdcQsNIiZgHGB', description: 'The artifact hash' }),
  }),
  downloadArtifactQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  downloadArtifactHeaders: t.Object({
    'x-artifact-client-ci': t.Optional(
      t.String({
        maxLength: 50,
        example: 'VERCEL',
        description:
          'The continuous integration or delivery environment where this artifact is downloaded.',
      }),
    ),
    'x-artifact-client-interactive': t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1,
        example: 0,
        description: '1 if the client is an interactive shell. Otherwise 0',
      }),
    ),
  }),
  downloadArtifactResponse200: t.File({
    description: 'An octet stream response that will be piped to the response stream.',
  }),
  uploadArtifactParams: t.Object({
    hash: t.String({ example: '12HKQaOmR5t5Uy6vdcQsNIiZgHGB', description: 'The artifact hash' }),
  }),
  uploadArtifactQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  uploadArtifactHeaders: t.Object({
    'content-length': t.Number({ description: 'The artifact size in bytes' }),
    'x-artifact-duration': t.Optional(
      t.Number({
        example: 400,
        description: 'The time taken to generate the uploaded artifact in milliseconds.',
      }),
    ),
    'x-artifact-client-ci': t.Optional(
      t.String({
        maxLength: 50,
        example: 'VERCEL',
        description:
          'The continuous integration or delivery environment where this artifact was generated.',
      }),
    ),
    'x-artifact-client-interactive': t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1,
        example: 0,
        description: '1 if the client is an interactive shell. Otherwise 0',
      }),
    ),
    'x-artifact-tag': t.Optional(
      t.String({
        maxLength: 600,
        example: 'Tc0BmHvJYMIYJ62/zx87YqO0Flxk+5Ovip25NY825CQ=',
        description:
          'The base64 encoded tag for this artifact. The value is sent back to clients when the artifact is downloaded as the header `x-artifact-tag`',
      }),
    ),
    'x-artifact-sha': t.Optional(
      t.String({
        maxLength: 200,
        description: 'The SHA of the source control revision that generated this artifact.',
      }),
    ),
    'x-artifact-dirty-hash': t.Optional(
      t.String({
        maxLength: 200,
        description:
          'A hash representing uncommitted changes in the working directory when this artifact was generated.',
      }),
    ),
  }),
  uploadArtifactBody: t.Uint8Array(),
  uploadArtifactResponse202: t.Object({ urls: t.Array(t.String()) }),
  artifactExistsParams: t.Object({
    hash: t.String({ example: '12HKQaOmR5t5Uy6vdcQsNIiZgHGB', description: 'The artifact hash' }),
  }),
  artifactExistsQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  artifactQueryQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  artifactQueryBody: t.Object({
    hashes: t.Array(t.String(), {
      example: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB', '34HKQaOmR5t5Uy6vasdasdasdasd'],
      description: 'artifact hashes',
    }),
  }),
  artifactQueryResponse200: t.Record(
    t.String(),
    t.Union([
      t.Union([
        t.Object({
          dirtyHash: t.Optional(t.String()),
          sha: t.Optional(t.String()),
          size: t.Number(),
          tag: t.Optional(t.String()),
          taskDurationMs: t.Number(),
        }),
        t.Object({ error: t.Object({ message: t.String() }) }),
      ]),
      t.Null(),
    ]),
  ),
  deleteAllArtifactsQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  deleteAllArtifactsResponse200: t.Object({ deletedCount: t.Number() }),
  getCertByIdParams: t.Object({ id: t.String({ description: 'The cert id' }) }),
  getCertByIdQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getCertByIdResponse200: t.Object({
    autoRenew: t.Union([t.Literal(false), t.Literal(true)]),
    cns: t.Array(t.String()),
    createdAt: t.Number(),
    expiresAt: t.Number(),
    id: t.String(),
  }),
  removeCertParams: t.Object({ id: t.String({ description: 'The cert id to remove' }) }),
  removeCertQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  removeCertResponse200: t.Object({}),
  getCertsQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getCertsResponse200: t.Object({
    certs: t.Array(
      t.Object({
        autoRenew: t.Union([t.Literal(false), t.Literal(true)]),
        cns: t.Array(t.String()),
        createdAt: t.Number(),
        expiresAt: t.Number(),
        id: t.String(),
      }),
    ),
    pagination: PaginationSchema,
  }),
  uploadCertQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  uploadCertBody: t.Object(
    {
      ca: t.String({ description: 'The certificate authority' }),
      key: t.String({ description: 'The certificate key' }),
      cert: t.String({ description: 'The certificate' }),
      skipValidation: t.Optional(t.Boolean({ description: 'Skip validation of the certificate' })),
    },
    { additionalProperties: false },
  ),
  uploadCertResponse200: t.Object({
    autoRenew: t.Union([t.Literal(false), t.Literal(true)]),
    cns: t.Array(t.String()),
    createdAt: t.Number(),
    expiresAt: t.Number(),
    id: t.String(),
  }),
  issueCertQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  issueCertBody: t.Object({
    cns: t.Optional(
      t.Array(t.String(), { description: 'The common names the cert should be issued for' }),
    ),
  }),
  issueCertResponse200: t.Object({
    autoRenew: t.Union([t.Literal(false), t.Literal(true)]),
    cns: t.Array(t.String()),
    createdAt: t.Number(),
    expiresAt: t.Number(),
    id: t.String(),
  }),
  getDeploymentFileContentsParams: t.Object({
    id: t.String({ description: 'The unique deployment identifier' }),
    fileId: t.String({ description: 'The unique file identifier' }),
  }),
  getDeploymentFileContentsQuery: t.Object({
    path: t.Optional(
      t.String({ description: 'Path to the file to fetch (only for Git deployments)' }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
} as const

export type V8Model = { [k in keyof typeof V8Model]: UnwrapSchema<(typeof V8Model)[k]> }
