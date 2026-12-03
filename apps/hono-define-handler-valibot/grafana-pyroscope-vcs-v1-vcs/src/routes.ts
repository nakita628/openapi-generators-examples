import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ConnectProtocolVersionSchema = v.pipe(
  v.literal(1),
  v.description('Define the version of the Connect protocol'),
)

export type ConnectProtocolVersion = v.InferOutput<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = v.pipe(
  v.number(),
  v.description('Define the timeout, in ms'),
)

export type ConnectTimeoutHeader = v.InferOutput<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = v.pipe(
  v.partial(
    v.looseObject({
      type: v.pipe(
        v.string(),
        v.description(
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
        ),
      ),
      value: v.pipe(
        v.file(),
        v.description(
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
        ),
      ),
      debug: v.pipe(
        v.variant('type', [v.pipe(v.any(), v.description('Detailed error information.'))]),
        v.description(
          "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
        ),
      ),
    }),
  ),
  v.description(
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  ),
)

export type ConnectErrorDetailsAny = v.InferOutput<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = v.pipe(
  v.partial(
    v.looseObject({
      code: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
        ),
        v.metadata({ examples: ['not_found'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
        ),
      ),
      details: v.pipe(
        v.array(ConnectErrorDetailsAnySchema),
        v.description(
          'A list of messages that carry the error details. There is no limit on the number of messages.',
        ),
      ),
    }),
  ),
  v.description(
    'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  ),
)

export type ConnectError = v.InferOutput<typeof ConnectErrorSchema>

export const VcsV1CommitAuthorSchema = v.partial(
  v.strictObject({
    login: v.pipe(v.string(), v.description('the author login')),
    avatarURL: v.pipe(v.string(), v.description('the author avatar URL')),
  }),
)

export type VcsV1CommitAuthor = v.InferOutput<typeof VcsV1CommitAuthorSchema>

export const VcsV1CommitInfoSchema = v.partial(
  v.strictObject({
    message: v.pipe(v.string(), v.description('the commit message')),
    author: v.pipe(VcsV1CommitAuthorSchema, v.description('the commit author login')),
    date: v.pipe(v.string(), v.description('the commit date')),
    sha: v.pipe(v.string(), v.description('the commit sha')),
    URL: v.pipe(v.string(), v.description('the full URL to the commit')),
  }),
)

export type VcsV1CommitInfo = v.InferOutput<typeof VcsV1CommitInfoSchema>

export const VcsV1GetCommitRequestSchema = v.partial(
  v.strictObject({
    repositoryURL: v.pipe(v.string(), v.description('the full path to the repository')),
    ref: v.pipe(v.string(), v.description('the vcs ref to get the file from')),
  }),
)

export type VcsV1GetCommitRequest = v.InferOutput<typeof VcsV1GetCommitRequestSchema>

export const VcsV1GetCommitResponseSchema = v.partial(
  v.strictObject({
    message: v.pipe(v.string(), v.description('the commit message')),
    author: v.pipe(VcsV1CommitAuthorSchema, v.description('the commit author login')),
    date: v.pipe(v.string(), v.description('the commit date')),
    sha: v.pipe(v.string(), v.description('the commit sha')),
    URL: v.pipe(v.string(), v.description('the full URL to the commit')),
  }),
)

export type VcsV1GetCommitResponse = v.InferOutput<typeof VcsV1GetCommitResponseSchema>

export const VcsV1GetCommitsRequestSchema = v.pipe(
  v.partial(v.strictObject({ repositoryUrl: v.string(), refs: v.array(v.string()) })),
  v.description('New messages for the GetCommits method'),
)

export type VcsV1GetCommitsRequest = v.InferOutput<typeof VcsV1GetCommitsRequestSchema>

export const VcsV1GetCommitsResponseSchema = v.partial(
  v.strictObject({ commits: v.array(VcsV1CommitInfoSchema) }),
)

export type VcsV1GetCommitsResponse = v.InferOutput<typeof VcsV1GetCommitsResponseSchema>

export const VcsV1GetFileRequestSchema = v.partial(
  v.strictObject({
    repositoryURL: v.pipe(v.string(), v.description('the full path to the repository')),
    ref: v.pipe(v.string(), v.description('the vcs ref to get the file from')),
    localPath: v.pipe(v.string(), v.description('the path to the file as provided by the symbols')),
    rootPath: v.pipe(
      v.string(),
      v.description('the root path where the project lives inside the repository'),
    ),
    functionName: v.pipe(v.string(), v.description('the function name as provided by the symbols')),
  }),
)

export type VcsV1GetFileRequest = v.InferOutput<typeof VcsV1GetFileRequestSchema>

export const VcsV1GetFileResponseSchema = v.partial(
  v.strictObject({
    content: v.pipe(v.string(), v.description('base64 content of the file')),
    URL: v.pipe(v.string(), v.description('the full URL to the file')),
  }),
)

export type VcsV1GetFileResponse = v.InferOutput<typeof VcsV1GetFileResponseSchema>

export const VcsV1GithubAppRequestSchema = v.partial(v.strictObject({}))

export type VcsV1GithubAppRequest = v.InferOutput<typeof VcsV1GithubAppRequestSchema>

export const VcsV1GithubAppResponseSchema = v.partial(
  v.strictObject({
    clientID: v.pipe(
      v.string(),
      v.description(
        'clientID must be propagated when calling\n https://github.com/login/oauth/authorize in the client_id query parameter.',
      ),
    ),
    callbackURL: v.pipe(
      v.string(),
      v.description(
        'If callbackURL is not empty, the URL should be propagated when\n calling https://github.com/login/oauth/authorize in the\n redirect_uri query parameter.',
      ),
    ),
  }),
)

export type VcsV1GithubAppResponse = v.InferOutput<typeof VcsV1GithubAppResponseSchema>

export const VcsV1GithubLoginRequestSchema = v.partial(
  v.strictObject({ authorizationCode: v.string() }),
)

export type VcsV1GithubLoginRequest = v.InferOutput<typeof VcsV1GithubLoginRequestSchema>

export const VcsV1GithubLoginResponseSchema = v.partial(
  v.strictObject({
    cookie: v.pipe(
      v.string(),
      v.description(
        "Deprecated\n In future version, this cookie won't be sent. Now, old cookie is sent\n alongside the new expected data (token, token_expires_at and\n refresh_token_expires_at). Frontend will be responsible of computing its\n own cookie from the new data. Remove after completing\n https://github.com/grafana/explore-profiles/issues/187",
      ),
    ),
    token: v.pipe(v.string(), v.description('base64 encoded encrypted token')),
    tokenExpiresAt: v.pipe(
      v.union([
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      v.description('Unix ms timestamp of when the token expires.'),
    ),
    refreshTokenExpiresAt: v.pipe(
      v.union([
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      v.description('Unix ms timestamp of when the refresh token expires.'),
    ),
  }),
)

export type VcsV1GithubLoginResponse = v.InferOutput<typeof VcsV1GithubLoginResponseSchema>

export const VcsV1GithubRefreshRequestSchema = v.partial(v.strictObject({}))

export type VcsV1GithubRefreshRequest = v.InferOutput<typeof VcsV1GithubRefreshRequestSchema>

export const VcsV1GithubRefreshResponseSchema = v.partial(
  v.strictObject({
    cookie: v.pipe(
      v.string(),
      v.description(
        "Deprecated\n In future version, this cookie won't be sent. Now, old cookie is sent\n alongside the new expected data (token, token_expires_at and\n refresh_token_expires_at). Frontend will be responsible of computing its\n own cookie from the new data. Remove after completing\n https://github.com/grafana/explore-profiles/issues/187",
      ),
    ),
    token: v.pipe(v.string(), v.description('base64 encoded encrypted token')),
    tokenExpiresAt: v.pipe(
      v.union([
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      v.description('Unix ms timestamp of when the token expires.'),
    ),
    refreshTokenExpiresAt: v.pipe(
      v.union([
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      v.description('Unix ms timestamp of when the refresh token expires.'),
    ),
  }),
)

export type VcsV1GithubRefreshResponse = v.InferOutput<typeof VcsV1GithubRefreshResponseSchema>

export const postVcsV1VCSServiceGetCommitHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: VcsV1GetCommitRequestSchema,
  response: VcsV1GetCommitResponseSchema,
})

export const postVcsV1VCSServiceGetCommitsHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: VcsV1GetCommitsRequestSchema,
  response: VcsV1GetCommitsResponseSchema,
})

export const postVcsV1VCSServiceGetFileHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: VcsV1GetFileRequestSchema,
  response: VcsV1GetFileResponseSchema,
})

export const postVcsV1VCSServiceGithubAppHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: VcsV1GithubAppRequestSchema,
  response: VcsV1GithubAppResponseSchema,
})

export const postVcsV1VCSServiceGithubLoginHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: VcsV1GithubLoginRequestSchema,
  response: VcsV1GithubLoginResponseSchema,
})

export const postVcsV1VCSServiceGithubRefreshHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: VcsV1GithubRefreshRequestSchema,
  response: VcsV1GithubRefreshResponseSchema,
})
