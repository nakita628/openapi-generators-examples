import { Type, type Static } from 'typebox'

export const ConnectProtocolVersionSchema = Type.Literal(1, {
  ref: 'connect-protocol-version',
  description: 'Define the version of the Connect protocol',
})

export type ConnectProtocolVersion = Static<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = Type.Number({
  ref: 'connect-timeout-header',
  description: 'Define the timeout, in ms',
})

export type ConnectTimeoutHeader = Static<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
      }),
    ),
    debug: Type.Optional(
      Type.Union([Type.Any({ description: 'Detailed error information.' })], {
        description:
          "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
      }),
    ),
  },
  {
    ref: 'connect.error_details.Any',
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  },
)

export type ConnectErrorDetailsAny = Static<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('canceled'),
          Type.Literal('unknown'),
          Type.Literal('invalid_argument'),
          Type.Literal('deadline_exceeded'),
          Type.Literal('not_found'),
          Type.Literal('already_exists'),
          Type.Literal('permission_denied'),
          Type.Literal('resource_exhausted'),
          Type.Literal('failed_precondition'),
          Type.Literal('aborted'),
          Type.Literal('out_of_range'),
          Type.Literal('unimplemented'),
          Type.Literal('internal'),
          Type.Literal('unavailable'),
          Type.Literal('data_loss'),
          Type.Literal('unauthenticated'),
        ],
        {
          description:
            'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
          examples: ['not_found'],
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      }),
    ),
    details: Type.Optional(
      Type.Array(ConnectErrorDetailsAnySchema, {
        description:
          'A list of messages that carry the error details. There is no limit on the number of messages.',
      }),
    ),
  },
  {
    ref: 'connect.error',
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  },
)

export type ConnectError = Static<typeof ConnectErrorSchema>

export const VcsV1CommitAuthorSchema = Type.Object(
  {
    login: Type.Optional(Type.String({ description: 'the author login' })),
    avatarURL: Type.Optional(Type.String({ description: 'the author avatar URL' })),
  },
  { ref: 'vcs.v1.CommitAuthor', additionalProperties: false },
)

export type VcsV1CommitAuthor = Static<typeof VcsV1CommitAuthorSchema>

export const VcsV1CommitInfoSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'the commit message' })),
    author: Type.Optional(VcsV1CommitAuthorSchema),
    date: Type.Optional(Type.String({ description: 'the commit date' })),
    sha: Type.Optional(Type.String({ description: 'the commit sha' })),
    URL: Type.Optional(Type.String({ description: 'the full URL to the commit' })),
  },
  { ref: 'vcs.v1.CommitInfo', additionalProperties: false },
)

export type VcsV1CommitInfo = Static<typeof VcsV1CommitInfoSchema>

export const VcsV1GetCommitRequestSchema = Type.Object(
  {
    repositoryURL: Type.Optional(Type.String({ description: 'the full path to the repository' })),
    ref: Type.Optional(Type.String({ description: 'the vcs ref to get the file from' })),
  },
  { ref: 'vcs.v1.GetCommitRequest', additionalProperties: false },
)

export type VcsV1GetCommitRequest = Static<typeof VcsV1GetCommitRequestSchema>

export const VcsV1GetCommitResponseSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'the commit message' })),
    author: Type.Optional(VcsV1CommitAuthorSchema),
    date: Type.Optional(Type.String({ description: 'the commit date' })),
    sha: Type.Optional(Type.String({ description: 'the commit sha' })),
    URL: Type.Optional(Type.String({ description: 'the full URL to the commit' })),
  },
  { ref: 'vcs.v1.GetCommitResponse', additionalProperties: false },
)

export type VcsV1GetCommitResponse = Static<typeof VcsV1GetCommitResponseSchema>

export const VcsV1GetCommitsRequestSchema = Type.Object(
  { repositoryUrl: Type.Optional(Type.String()), refs: Type.Optional(Type.Array(Type.String())) },
  {
    ref: 'vcs.v1.GetCommitsRequest',
    additionalProperties: false,
    description: 'New messages for the GetCommits method',
  },
)

export type VcsV1GetCommitsRequest = Static<typeof VcsV1GetCommitsRequestSchema>

export const VcsV1GetCommitsResponseSchema = Type.Object(
  { commits: Type.Optional(Type.Array(VcsV1CommitInfoSchema)) },
  { ref: 'vcs.v1.GetCommitsResponse', additionalProperties: false },
)

export type VcsV1GetCommitsResponse = Static<typeof VcsV1GetCommitsResponseSchema>

export const VcsV1GetFileRequestSchema = Type.Object(
  {
    repositoryURL: Type.Optional(Type.String({ description: 'the full path to the repository' })),
    ref: Type.Optional(Type.String({ description: 'the vcs ref to get the file from' })),
    localPath: Type.Optional(
      Type.String({ description: 'the path to the file as provided by the symbols' }),
    ),
    rootPath: Type.Optional(
      Type.String({ description: 'the root path where the project lives inside the repository' }),
    ),
    functionName: Type.Optional(
      Type.String({ description: 'the function name as provided by the symbols' }),
    ),
  },
  { ref: 'vcs.v1.GetFileRequest', additionalProperties: false },
)

export type VcsV1GetFileRequest = Static<typeof VcsV1GetFileRequestSchema>

export const VcsV1GetFileResponseSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'base64 content of the file' })),
    URL: Type.Optional(Type.String({ description: 'the full URL to the file' })),
  },
  { ref: 'vcs.v1.GetFileResponse', additionalProperties: false },
)

export type VcsV1GetFileResponse = Static<typeof VcsV1GetFileResponseSchema>

export const VcsV1GithubAppRequestSchema = Type.Object(
  {},
  { ref: 'vcs.v1.GithubAppRequest', additionalProperties: false },
)

export type VcsV1GithubAppRequest = Static<typeof VcsV1GithubAppRequestSchema>

export const VcsV1GithubAppResponseSchema = Type.Object(
  {
    clientID: Type.Optional(
      Type.String({
        description:
          'clientID must be propagated when calling\n https://github.com/login/oauth/authorize in the client_id query parameter.',
      }),
    ),
    callbackURL: Type.Optional(
      Type.String({
        description:
          'If callbackURL is not empty, the URL should be propagated when\n calling https://github.com/login/oauth/authorize in the\n redirect_uri query parameter.',
      }),
    ),
  },
  { ref: 'vcs.v1.GithubAppResponse', additionalProperties: false },
)

export type VcsV1GithubAppResponse = Static<typeof VcsV1GithubAppResponseSchema>

export const VcsV1GithubLoginRequestSchema = Type.Object(
  { authorizationCode: Type.Optional(Type.String()) },
  { ref: 'vcs.v1.GithubLoginRequest', additionalProperties: false },
)

export type VcsV1GithubLoginRequest = Static<typeof VcsV1GithubLoginRequestSchema>

export const VcsV1GithubLoginResponseSchema = Type.Object(
  {
    cookie: Type.Optional(
      Type.String({
        description:
          "Deprecated\n In future version, this cookie won't be sent. Now, old cookie is sent\n alongside the new expected data (token, token_expires_at and\n refresh_token_expires_at). Frontend will be responsible of computing its\n own cookie from the new data. Remove after completing\n https://github.com/grafana/explore-profiles/issues/187",
      }),
    ),
    token: Type.Optional(Type.String({ description: 'base64 encoded encrypted token' })),
    tokenExpiresAt: Type.Optional(
      Type.String({ description: 'Unix ms timestamp of when the token expires.' }),
    ),
    refreshTokenExpiresAt: Type.Optional(
      Type.String({ description: 'Unix ms timestamp of when the refresh token expires.' }),
    ),
  },
  { ref: 'vcs.v1.GithubLoginResponse', additionalProperties: false },
)

export type VcsV1GithubLoginResponse = Static<typeof VcsV1GithubLoginResponseSchema>

export const VcsV1GithubRefreshRequestSchema = Type.Object(
  {},
  { ref: 'vcs.v1.GithubRefreshRequest', additionalProperties: false },
)

export type VcsV1GithubRefreshRequest = Static<typeof VcsV1GithubRefreshRequestSchema>

export const VcsV1GithubRefreshResponseSchema = Type.Object(
  {
    cookie: Type.Optional(
      Type.String({
        description:
          "Deprecated\n In future version, this cookie won't be sent. Now, old cookie is sent\n alongside the new expected data (token, token_expires_at and\n refresh_token_expires_at). Frontend will be responsible of computing its\n own cookie from the new data. Remove after completing\n https://github.com/grafana/explore-profiles/issues/187",
      }),
    ),
    token: Type.Optional(Type.String({ description: 'base64 encoded encrypted token' })),
    tokenExpiresAt: Type.Optional(
      Type.String({ description: 'Unix ms timestamp of when the token expires.' }),
    ),
    refreshTokenExpiresAt: Type.Optional(
      Type.String({ description: 'Unix ms timestamp of when the refresh token expires.' }),
    ),
  },
  { ref: 'vcs.v1.GithubRefreshResponse', additionalProperties: false },
)

export type VcsV1GithubRefreshResponse = Static<typeof VcsV1GithubRefreshResponseSchema>
