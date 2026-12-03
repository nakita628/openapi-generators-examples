import { t } from 'elysia'

export const ConnectProtocolVersionSchema = t.Literal(1, {
  title: 'Connect-Protocol-Version',
  description: 'Define the version of the Connect protocol',
})

export const ConnectTimeoutHeaderSchema = t.Number({
  title: 'Connect-Timeout-Ms',
  description: 'Define the timeout, in ms',
})

export const ConnectErrorDetailsAnySchema = t.Object(
  {
    type: t.Optional(
      t.String({
        description:
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
      }),
    ),
    value: t.Optional(
      t.File({
        description:
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
      }),
    ),
    debug: t.Optional(t.Object({}, { title: 'Any', description: 'Detailed error information.' })),
  },
  {
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  },
)

export const ConnectErrorSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(
        [
          'canceled',
          'unknown',
          'invalid_argument',
          'deadline_exceeded',
          'not_found',
          'already_exists',
          'permission_denied',
          'resource_exhausted',
          'failed_precondition',
          'aborted',
          'out_of_range',
          'unimplemented',
          'internal',
          'unavailable',
          'data_loss',
          'unauthenticated',
        ],
        {
          examples: ['not_found'],
          description:
            'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
          default: undefined,
        },
      ),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      }),
    ),
    details: t.Optional(
      t.Array(ConnectErrorDetailsAnySchema, {
        description:
          'A list of messages that carry the error details. There is no limit on the number of messages.',
      }),
    ),
  },
  {
    title: 'Connect Error',
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  },
)

export const VcsV1CommitAuthorSchema = t.Object(
  {
    login: t.Optional(t.String({ title: 'login', description: 'the author login' })),
    avatarURL: t.Optional(t.String({ title: 'avatarURL', description: 'the author avatar URL' })),
  },
  { additionalProperties: false, title: 'CommitAuthor' },
)

export const VcsV1CommitInfoSchema = t.Object(
  {
    message: t.Optional(t.String({ title: 'message', description: 'the commit message' })),
    author: t.Optional(VcsV1CommitAuthorSchema),
    date: t.Optional(t.String({ title: 'date', description: 'the commit date' })),
    sha: t.Optional(t.String({ title: 'sha', description: 'the commit sha' })),
    URL: t.Optional(t.String({ title: 'URL', description: 'the full URL to the commit' })),
  },
  { additionalProperties: false, title: 'CommitInfo' },
)

export const VcsV1GetCommitRequestSchema = t.Object(
  {
    repositoryURL: t.Optional(
      t.String({ title: 'repositoryURL', description: 'the full path to the repository' }),
    ),
    ref: t.Optional(t.String({ title: 'ref', description: 'the vcs ref to get the file from' })),
  },
  { additionalProperties: false, title: 'GetCommitRequest' },
)

export const VcsV1GetCommitResponseSchema = t.Object(
  {
    message: t.Optional(t.String({ title: 'message', description: 'the commit message' })),
    author: t.Optional(VcsV1CommitAuthorSchema),
    date: t.Optional(t.String({ title: 'date', description: 'the commit date' })),
    sha: t.Optional(t.String({ title: 'sha', description: 'the commit sha' })),
    URL: t.Optional(t.String({ title: 'URL', description: 'the full URL to the commit' })),
  },
  { additionalProperties: false, title: 'GetCommitResponse' },
)

export const VcsV1GetCommitsRequestSchema = t.Object(
  {
    repositoryUrl: t.Optional(t.String({ title: 'repository_url' })),
    refs: t.Optional(t.Array(t.String(), { title: 'refs' })),
  },
  {
    additionalProperties: false,
    title: 'GetCommitsRequest',
    description: 'New messages for the GetCommits method',
  },
)

export const VcsV1GetCommitsResponseSchema = t.Object(
  { commits: t.Optional(t.Array(VcsV1CommitInfoSchema, { title: 'commits' })) },
  { additionalProperties: false, title: 'GetCommitsResponse' },
)

export const VcsV1GetFileRequestSchema = t.Object(
  {
    repositoryURL: t.Optional(
      t.String({ title: 'repositoryURL', description: 'the full path to the repository' }),
    ),
    ref: t.Optional(t.String({ title: 'ref', description: 'the vcs ref to get the file from' })),
    localPath: t.Optional(
      t.String({
        title: 'localPath',
        description: 'the path to the file as provided by the symbols',
      }),
    ),
    rootPath: t.Optional(
      t.String({
        title: 'rootPath',
        description: 'the root path where the project lives inside the repository',
      }),
    ),
    functionName: t.Optional(
      t.String({
        title: 'functionName',
        description: 'the function name as provided by the symbols',
      }),
    ),
  },
  { additionalProperties: false, title: 'GetFileRequest' },
)

export const VcsV1GetFileResponseSchema = t.Object(
  {
    content: t.Optional(t.String({ title: 'content', description: 'base64 content of the file' })),
    URL: t.Optional(t.String({ title: 'URL', description: 'the full URL to the file' })),
  },
  { additionalProperties: false, title: 'GetFileResponse' },
)

export const VcsV1GithubAppRequestSchema = t.Object(
  {},
  { additionalProperties: false, title: 'GithubAppRequest' },
)

export const VcsV1GithubAppResponseSchema = t.Object(
  {
    clientID: t.Optional(
      t.String({
        title: 'clientID',
        description:
          'clientID must be propagated when calling\n https://github.com/login/oauth/authorize in the client_id query parameter.',
      }),
    ),
    callbackURL: t.Optional(
      t.String({
        title: 'callbackURL',
        description:
          'If callbackURL is not empty, the URL should be propagated when\n calling https://github.com/login/oauth/authorize in the\n redirect_uri query parameter.',
      }),
    ),
  },
  { additionalProperties: false, title: 'GithubAppResponse' },
)

export const VcsV1GithubLoginRequestSchema = t.Object(
  { authorizationCode: t.Optional(t.String({ title: 'authorizationCode' })) },
  { additionalProperties: false, title: 'GithubLoginRequest' },
)

export const VcsV1GithubLoginResponseSchema = t.Object(
  {
    cookie: t.Optional(
      t.String({
        title: 'cookie',
        description:
          "Deprecated\n In future version, this cookie won't be sent. Now, old cookie is sent\n alongside the new expected data (token, token_expires_at and\n refresh_token_expires_at). Frontend will be responsible of computing its\n own cookie from the new data. Remove after completing\n https://github.com/grafana/explore-profiles/issues/187",
      }),
    ),
    token: t.Optional(t.String({ title: 'token', description: 'base64 encoded encrypted token' })),
    tokenExpiresAt: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'token_expires_at',
          description: 'Unix ms timestamp of when the token expires.',
        }),
        t.String({
          title: 'token_expires_at',
          description: 'Unix ms timestamp of when the token expires.',
        }),
      ]),
    ),
    refreshTokenExpiresAt: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'refresh_token_expires_at',
          description: 'Unix ms timestamp of when the refresh token expires.',
        }),
        t.String({
          title: 'refresh_token_expires_at',
          description: 'Unix ms timestamp of when the refresh token expires.',
        }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'GithubLoginResponse' },
)

export const VcsV1GithubRefreshRequestSchema = t.Object(
  {},
  { additionalProperties: false, title: 'GithubRefreshRequest' },
)

export const VcsV1GithubRefreshResponseSchema = t.Object(
  {
    cookie: t.Optional(
      t.String({
        title: 'cookie',
        description:
          "Deprecated\n In future version, this cookie won't be sent. Now, old cookie is sent\n alongside the new expected data (token, token_expires_at and\n refresh_token_expires_at). Frontend will be responsible of computing its\n own cookie from the new data. Remove after completing\n https://github.com/grafana/explore-profiles/issues/187",
      }),
    ),
    token: t.Optional(t.String({ title: 'token', description: 'base64 encoded encrypted token' })),
    tokenExpiresAt: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'token_expires_at',
          description: 'Unix ms timestamp of when the token expires.',
        }),
        t.String({
          title: 'token_expires_at',
          description: 'Unix ms timestamp of when the token expires.',
        }),
      ]),
    ),
    refreshTokenExpiresAt: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'refresh_token_expires_at',
          description: 'Unix ms timestamp of when the refresh token expires.',
        }),
        t.String({
          title: 'refresh_token_expires_at',
          description: 'Unix ms timestamp of when the refresh token expires.',
        }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'GithubRefreshResponse' },
)
