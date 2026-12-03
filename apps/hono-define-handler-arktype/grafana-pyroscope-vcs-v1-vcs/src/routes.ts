import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ConnectProtocolVersionSchema = type('1').describe(
  'Define the version of the Connect protocol',
)

export type ConnectProtocolVersion = typeof ConnectProtocolVersionSchema.infer

export const ConnectTimeoutHeaderSchema = type('number').describe('Define the timeout, in ms')

export type ConnectTimeoutHeader = typeof ConnectTimeoutHeaderSchema.infer

export const ConnectErrorDetailsAnySchema = type({
  'type?': type('string').describe(
    'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
  ),
  'value?': type('File').describe(
    'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
  ),
  'debug?': type('unknown')
    .describe('Detailed error information.')
    .describe(
      "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
    ),
  '+': 'delete',
}).describe(
  'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
)

export type ConnectErrorDetailsAny = typeof ConnectErrorDetailsAnySchema.infer

export const ConnectErrorSchema = type({
  'code?': type(
    "'canceled' | 'unknown' | 'invalid_argument' | 'deadline_exceeded' | 'not_found' | 'already_exists' | 'permission_denied' | 'resource_exhausted' | 'failed_precondition' | 'aborted' | 'out_of_range' | 'unimplemented' | 'internal' | 'unavailable' | 'data_loss' | 'unauthenticated'",
  ).describe(
    'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
  ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
  ),
  'details?': type(ConnectErrorDetailsAnySchema)
    .array()
    .describe(
      'A list of messages that carry the error details. There is no limit on the number of messages.',
    ),
  '+': 'delete',
}).describe(
  'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
)

export type ConnectError = typeof ConnectErrorSchema.infer

export const VcsV1CommitAuthorSchema = type({
  'login?': type('string').describe('the author login'),
  'avatarURL?': type('string').describe('the author avatar URL'),
  '+': 'reject',
})

export type VcsV1CommitAuthor = typeof VcsV1CommitAuthorSchema.infer

export const VcsV1CommitInfoSchema = type({
  'message?': type('string').describe('the commit message'),
  'author?': VcsV1CommitAuthorSchema.describe('the commit author login'),
  'date?': type('string').describe('the commit date'),
  'sha?': type('string').describe('the commit sha'),
  'URL?': type('string').describe('the full URL to the commit'),
  '+': 'reject',
})

export type VcsV1CommitInfo = typeof VcsV1CommitInfoSchema.infer

export const VcsV1GetCommitRequestSchema = type({
  'repositoryURL?': type('string').describe('the full path to the repository'),
  'ref?': type('string').describe('the vcs ref to get the file from'),
  '+': 'reject',
})

export type VcsV1GetCommitRequest = typeof VcsV1GetCommitRequestSchema.infer

export const VcsV1GetCommitResponseSchema = type({
  'message?': type('string').describe('the commit message'),
  'author?': VcsV1CommitAuthorSchema.describe('the commit author login'),
  'date?': type('string').describe('the commit date'),
  'sha?': type('string').describe('the commit sha'),
  'URL?': type('string').describe('the full URL to the commit'),
  '+': 'reject',
})

export type VcsV1GetCommitResponse = typeof VcsV1GetCommitResponseSchema.infer

export const VcsV1GetCommitsRequestSchema = type({
  'repositoryUrl?': 'string',
  'refs?': 'string[]',
  '+': 'reject',
}).describe('New messages for the GetCommits method')

export type VcsV1GetCommitsRequest = typeof VcsV1GetCommitsRequestSchema.infer

export const VcsV1GetCommitsResponseSchema = type({
  'commits?': type(VcsV1CommitInfoSchema).array(),
  '+': 'reject',
})

export type VcsV1GetCommitsResponse = typeof VcsV1GetCommitsResponseSchema.infer

export const VcsV1GetFileRequestSchema = type({
  'repositoryURL?': type('string').describe('the full path to the repository'),
  'ref?': type('string').describe('the vcs ref to get the file from'),
  'localPath?': type('string').describe('the path to the file as provided by the symbols'),
  'rootPath?': type('string').describe(
    'the root path where the project lives inside the repository',
  ),
  'functionName?': type('string').describe('the function name as provided by the symbols'),
  '+': 'reject',
})

export type VcsV1GetFileRequest = typeof VcsV1GetFileRequestSchema.infer

export const VcsV1GetFileResponseSchema = type({
  'content?': type('string').describe('base64 content of the file'),
  'URL?': type('string').describe('the full URL to the file'),
  '+': 'reject',
})

export type VcsV1GetFileResponse = typeof VcsV1GetFileResponseSchema.infer

export const VcsV1GithubAppRequestSchema = type({ '+': 'reject' })

export type VcsV1GithubAppRequest = typeof VcsV1GithubAppRequestSchema.infer

export const VcsV1GithubAppResponseSchema = type({
  'clientID?': type('string').describe(
    'clientID must be propagated when calling\n https://github.com/login/oauth/authorize in the client_id query parameter.',
  ),
  'callbackURL?': type('string').describe(
    'If callbackURL is not empty, the URL should be propagated when\n calling https://github.com/login/oauth/authorize in the\n redirect_uri query parameter.',
  ),
  '+': 'reject',
})

export type VcsV1GithubAppResponse = typeof VcsV1GithubAppResponseSchema.infer

export const VcsV1GithubLoginRequestSchema = type({ 'authorizationCode?': 'string', '+': 'reject' })

export type VcsV1GithubLoginRequest = typeof VcsV1GithubLoginRequestSchema.infer

export const VcsV1GithubLoginResponseSchema = type({
  'cookie?': type('string').describe(
    "Deprecated\n In future version, this cookie won't be sent. Now, old cookie is sent\n alongside the new expected data (token, token_expires_at and\n refresh_token_expires_at). Frontend will be responsible of computing its\n own cookie from the new data. Remove after completing\n https://github.com/grafana/explore-profiles/issues/187",
  ),
  'token?': type('string').describe('base64 encoded encrypted token'),
  'tokenExpiresAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Unix ms timestamp of when the token expires.'),
  'refreshTokenExpiresAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Unix ms timestamp of when the refresh token expires.'),
  '+': 'reject',
})

export type VcsV1GithubLoginResponse = typeof VcsV1GithubLoginResponseSchema.infer

export const VcsV1GithubRefreshRequestSchema = type({ '+': 'reject' })

export type VcsV1GithubRefreshRequest = typeof VcsV1GithubRefreshRequestSchema.infer

export const VcsV1GithubRefreshResponseSchema = type({
  'cookie?': type('string').describe(
    "Deprecated\n In future version, this cookie won't be sent. Now, old cookie is sent\n alongside the new expected data (token, token_expires_at and\n refresh_token_expires_at). Frontend will be responsible of computing its\n own cookie from the new data. Remove after completing\n https://github.com/grafana/explore-profiles/issues/187",
  ),
  'token?': type('string').describe('base64 encoded encrypted token'),
  'tokenExpiresAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Unix ms timestamp of when the token expires.'),
  'refreshTokenExpiresAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Unix ms timestamp of when the refresh token expires.'),
  '+': 'reject',
})

export type VcsV1GithubRefreshResponse = typeof VcsV1GithubRefreshResponseSchema.infer

export const postVcsV1VCSServiceGetCommitHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': VcsV1GetCommitRequestSchema['~standard'] },
  response: { '~standard': VcsV1GetCommitResponseSchema['~standard'] },
})

export const postVcsV1VCSServiceGetCommitsHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': VcsV1GetCommitsRequestSchema['~standard'] },
  response: { '~standard': VcsV1GetCommitsResponseSchema['~standard'] },
})

export const postVcsV1VCSServiceGetFileHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': VcsV1GetFileRequestSchema['~standard'] },
  response: { '~standard': VcsV1GetFileResponseSchema['~standard'] },
})

export const postVcsV1VCSServiceGithubAppHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': VcsV1GithubAppRequestSchema['~standard'] },
  response: { '~standard': VcsV1GithubAppResponseSchema['~standard'] },
})

export const postVcsV1VCSServiceGithubLoginHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': VcsV1GithubLoginRequestSchema['~standard'] },
  response: { '~standard': VcsV1GithubLoginResponseSchema['~standard'] },
})

export const postVcsV1VCSServiceGithubRefreshHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': VcsV1GithubRefreshRequestSchema['~standard'] },
  response: { '~standard': VcsV1GithubRefreshResponseSchema['~standard'] },
})
