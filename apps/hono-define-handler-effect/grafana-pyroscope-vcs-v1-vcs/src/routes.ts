import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ConnectProtocolVersionSchema = Schema.Literal(1).annotate({
  description: 'Define the version of the Connect protocol',
})

export type ConnectProtocolVersion = Schema.Schema.Type<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = Schema.Number.annotate({
  description: 'Define the timeout, in ms',
})

export type ConnectTimeoutHeader = Schema.Schema.Type<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
    }),
  ),
  debug: Schema.optionalKey(
    Schema.Union([
      Schema.Unknown.annotate({ description: 'Detailed error information.' }),
    ]).annotate({
      description:
        "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
    }),
  ),
}).annotate({
  description:
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
})

export type ConnectErrorDetailsAny = Schema.Schema.Type<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
      jsonSchemaExamples: ['not_found'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(ConnectErrorDetailsAnySchema).annotate({
      description:
        'A list of messages that carry the error details. There is no limit on the number of messages.',
    }),
  ),
}).annotate({
  description:
    'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
})

export type ConnectError = Schema.Schema.Type<typeof ConnectErrorSchema>

export const VcsV1CommitAuthorSchema = Schema.StructWithRest(
  Schema.Struct({
    login: Schema.optionalKey(Schema.String.annotate({ description: 'the author login' })),
    avatarURL: Schema.optionalKey(Schema.String.annotate({ description: 'the author avatar URL' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['login', 'avatarURL'].includes(key)),
  ),
)

export type VcsV1CommitAuthor = Schema.Schema.Type<typeof VcsV1CommitAuthorSchema>

export const VcsV1CommitInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(Schema.String.annotate({ description: 'the commit message' })),
    author: Schema.optionalKey(
      VcsV1CommitAuthorSchema.annotate({ description: 'the commit author login' }),
    ),
    date: Schema.optionalKey(Schema.String.annotate({ description: 'the commit date' })),
    sha: Schema.optionalKey(Schema.String.annotate({ description: 'the commit sha' })),
    URL: Schema.optionalKey(Schema.String.annotate({ description: 'the full URL to the commit' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['message', 'author', 'date', 'sha', 'URL'].includes(key)),
  ),
)

export type VcsV1CommitInfo = Schema.Schema.Type<typeof VcsV1CommitInfoSchema>

export const VcsV1GetCommitRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    repositoryURL: Schema.optionalKey(
      Schema.String.annotate({ description: 'the full path to the repository' }),
    ),
    ref: Schema.optionalKey(
      Schema.String.annotate({ description: 'the vcs ref to get the file from' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['repositoryURL', 'ref'].includes(key)),
  ),
)

export type VcsV1GetCommitRequest = Schema.Schema.Type<typeof VcsV1GetCommitRequestSchema>

export const VcsV1GetCommitResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(Schema.String.annotate({ description: 'the commit message' })),
    author: Schema.optionalKey(
      VcsV1CommitAuthorSchema.annotate({ description: 'the commit author login' }),
    ),
    date: Schema.optionalKey(Schema.String.annotate({ description: 'the commit date' })),
    sha: Schema.optionalKey(Schema.String.annotate({ description: 'the commit sha' })),
    URL: Schema.optionalKey(Schema.String.annotate({ description: 'the full URL to the commit' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['message', 'author', 'date', 'sha', 'URL'].includes(key)),
  ),
)

export type VcsV1GetCommitResponse = Schema.Schema.Type<typeof VcsV1GetCommitResponseSchema>

export const VcsV1GetCommitsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    repositoryUrl: Schema.optionalKey(Schema.String),
    refs: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['repositoryUrl', 'refs'].includes(key)),
    ),
  )
  .annotate({ description: 'New messages for the GetCommits method' })

export type VcsV1GetCommitsRequest = Schema.Schema.Type<typeof VcsV1GetCommitsRequestSchema>

export const VcsV1GetCommitsResponseSchema = Schema.StructWithRest(
  Schema.Struct({ commits: Schema.optionalKey(Schema.Array(VcsV1CommitInfoSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['commits'].includes(key))))

export type VcsV1GetCommitsResponse = Schema.Schema.Type<typeof VcsV1GetCommitsResponseSchema>

export const VcsV1GetFileRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    repositoryURL: Schema.optionalKey(
      Schema.String.annotate({ description: 'the full path to the repository' }),
    ),
    ref: Schema.optionalKey(
      Schema.String.annotate({ description: 'the vcs ref to get the file from' }),
    ),
    localPath: Schema.optionalKey(
      Schema.String.annotate({ description: 'the path to the file as provided by the symbols' }),
    ),
    rootPath: Schema.optionalKey(
      Schema.String.annotate({
        description: 'the root path where the project lives inside the repository',
      }),
    ),
    functionName: Schema.optionalKey(
      Schema.String.annotate({ description: 'the function name as provided by the symbols' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['repositoryURL', 'ref', 'localPath', 'rootPath', 'functionName'].includes(key),
    ),
  ),
)

export type VcsV1GetFileRequest = Schema.Schema.Type<typeof VcsV1GetFileRequestSchema>

export const VcsV1GetFileResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(
      Schema.String.annotate({ description: 'base64 content of the file' }),
    ),
    URL: Schema.optionalKey(Schema.String.annotate({ description: 'the full URL to the file' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['content', 'URL'].includes(key))),
)

export type VcsV1GetFileResponse = Schema.Schema.Type<typeof VcsV1GetFileResponseSchema>

export const VcsV1GithubAppRequestSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type VcsV1GithubAppRequest = Schema.Schema.Type<typeof VcsV1GithubAppRequestSchema>

export const VcsV1GithubAppResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    clientID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'clientID must be propagated when calling\n https://github.com/login/oauth/authorize in the client_id query parameter.',
      }),
    ),
    callbackURL: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If callbackURL is not empty, the URL should be propagated when\n calling https://github.com/login/oauth/authorize in the\n redirect_uri query parameter.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['clientID', 'callbackURL'].includes(key)),
  ),
)

export type VcsV1GithubAppResponse = Schema.Schema.Type<typeof VcsV1GithubAppResponseSchema>

export const VcsV1GithubLoginRequestSchema = Schema.StructWithRest(
  Schema.Struct({ authorizationCode: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['authorizationCode'].includes(key)),
  ),
)

export type VcsV1GithubLoginRequest = Schema.Schema.Type<typeof VcsV1GithubLoginRequestSchema>

export const VcsV1GithubLoginResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    cookie: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Deprecated\n In future version, this cookie won't be sent. Now, old cookie is sent\n alongside the new expected data (token, token_expires_at and\n refresh_token_expires_at). Frontend will be responsible of computing its\n own cookie from the new data. Remove after completing\n https://github.com/grafana/explore-profiles/issues/187",
      }),
    ),
    token: Schema.optionalKey(
      Schema.String.annotate({ description: 'base64 encoded encrypted token' }),
    ),
    tokenExpiresAt: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        Schema.String,
      ]).annotate({ description: 'Unix ms timestamp of when the token expires.' }),
    ),
    refreshTokenExpiresAt: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        Schema.String,
      ]).annotate({ description: 'Unix ms timestamp of when the refresh token expires.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['cookie', 'token', 'tokenExpiresAt', 'refreshTokenExpiresAt'].includes(key),
    ),
  ),
)

export type VcsV1GithubLoginResponse = Schema.Schema.Type<typeof VcsV1GithubLoginResponseSchema>

export const VcsV1GithubRefreshRequestSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type VcsV1GithubRefreshRequest = Schema.Schema.Type<typeof VcsV1GithubRefreshRequestSchema>

export const VcsV1GithubRefreshResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    cookie: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Deprecated\n In future version, this cookie won't be sent. Now, old cookie is sent\n alongside the new expected data (token, token_expires_at and\n refresh_token_expires_at). Frontend will be responsible of computing its\n own cookie from the new data. Remove after completing\n https://github.com/grafana/explore-profiles/issues/187",
      }),
    ),
    token: Schema.optionalKey(
      Schema.String.annotate({ description: 'base64 encoded encrypted token' }),
    ),
    tokenExpiresAt: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        Schema.String,
      ]).annotate({ description: 'Unix ms timestamp of when the token expires.' }),
    ),
    refreshTokenExpiresAt: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        Schema.String,
      ]).annotate({ description: 'Unix ms timestamp of when the refresh token expires.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['cookie', 'token', 'tokenExpiresAt', 'refreshTokenExpiresAt'].includes(key),
    ),
  ),
)

export type VcsV1GithubRefreshResponse = Schema.Schema.Type<typeof VcsV1GithubRefreshResponseSchema>

export const postVcsV1VCSServiceGetCommitHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connect-protocol-version': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literal(1)))
        .annotate({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Define the timeout, in ms' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VcsV1GetCommitRequestSchema),
  response: Schema.toStandardSchemaV1(VcsV1GetCommitResponseSchema),
})

export const postVcsV1VCSServiceGetCommitsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connect-protocol-version': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literal(1)))
        .annotate({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Define the timeout, in ms' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VcsV1GetCommitsRequestSchema),
  response: Schema.toStandardSchemaV1(VcsV1GetCommitsResponseSchema),
})

export const postVcsV1VCSServiceGetFileHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connect-protocol-version': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literal(1)))
        .annotate({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Define the timeout, in ms' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VcsV1GetFileRequestSchema),
  response: Schema.toStandardSchemaV1(VcsV1GetFileResponseSchema),
})

export const postVcsV1VCSServiceGithubAppHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connect-protocol-version': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literal(1)))
        .annotate({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Define the timeout, in ms' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VcsV1GithubAppRequestSchema),
  response: Schema.toStandardSchemaV1(VcsV1GithubAppResponseSchema),
})

export const postVcsV1VCSServiceGithubLoginHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connect-protocol-version': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literal(1)))
        .annotate({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Define the timeout, in ms' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VcsV1GithubLoginRequestSchema),
  response: Schema.toStandardSchemaV1(VcsV1GithubLoginResponseSchema),
})

export const postVcsV1VCSServiceGithubRefreshHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connect-protocol-version': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literal(1)))
        .annotate({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Define the timeout, in ms' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VcsV1GithubRefreshRequestSchema),
  response: Schema.toStandardSchemaV1(VcsV1GithubRefreshResponseSchema),
})
