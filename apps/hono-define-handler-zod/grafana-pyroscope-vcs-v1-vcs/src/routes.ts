import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ConnectProtocolVersionSchema = z
  .literal(1)
  .meta({ description: 'Define the version of the Connect protocol' })

export type ConnectProtocolVersion = z.infer<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = z
  .number()
  .meta({ description: 'Define the timeout, in ms' })

export type ConnectTimeoutHeader = z.infer<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = z
  .looseObject({
    type: z
      .string()
      .meta({
        description:
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
      })
      .exactOptional(),
    value: z
      .file()
      .meta({
        description:
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
      })
      .exactOptional(),
    debug: z
      .discriminatedUnion('type', [z.any().meta({ description: 'Detailed error information.' })])
      .meta({
        description:
          "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  })

export type ConnectErrorDetailsAny = z.infer<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = z
  .looseObject({
    code: z
      .enum([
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
      ])
      .meta({
        description:
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
        examples: ['not_found'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      })
      .exactOptional(),
    details: z
      .array(ConnectErrorDetailsAnySchema)
      .meta({
        description:
          'A list of messages that carry the error details. There is no limit on the number of messages.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  })

export type ConnectError = z.infer<typeof ConnectErrorSchema>

export const VcsV1CommitAuthorSchema = z.strictObject({
  login: z.string().meta({ description: 'the author login' }).exactOptional(),
  avatarURL: z.string().meta({ description: 'the author avatar URL' }).exactOptional(),
})

export type VcsV1CommitAuthor = z.infer<typeof VcsV1CommitAuthorSchema>

export const VcsV1CommitInfoSchema = z.strictObject({
  message: z.string().meta({ description: 'the commit message' }).exactOptional(),
  author: VcsV1CommitAuthorSchema.meta({ description: 'the commit author login' }).exactOptional(),
  date: z.string().meta({ description: 'the commit date' }).exactOptional(),
  sha: z.string().meta({ description: 'the commit sha' }).exactOptional(),
  URL: z.string().meta({ description: 'the full URL to the commit' }).exactOptional(),
})

export type VcsV1CommitInfo = z.infer<typeof VcsV1CommitInfoSchema>

export const VcsV1GetCommitRequestSchema = z.strictObject({
  repositoryURL: z
    .string()
    .meta({ description: 'the full path to the repository' })
    .exactOptional(),
  ref: z.string().meta({ description: 'the vcs ref to get the file from' }).exactOptional(),
})

export type VcsV1GetCommitRequest = z.infer<typeof VcsV1GetCommitRequestSchema>

export const VcsV1GetCommitResponseSchema = z.strictObject({
  message: z.string().meta({ description: 'the commit message' }).exactOptional(),
  author: VcsV1CommitAuthorSchema.meta({ description: 'the commit author login' }).exactOptional(),
  date: z.string().meta({ description: 'the commit date' }).exactOptional(),
  sha: z.string().meta({ description: 'the commit sha' }).exactOptional(),
  URL: z.string().meta({ description: 'the full URL to the commit' }).exactOptional(),
})

export type VcsV1GetCommitResponse = z.infer<typeof VcsV1GetCommitResponseSchema>

export const VcsV1GetCommitsRequestSchema = z
  .strictObject({
    repositoryUrl: z.string().exactOptional(),
    refs: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'New messages for the GetCommits method' })

export type VcsV1GetCommitsRequest = z.infer<typeof VcsV1GetCommitsRequestSchema>

export const VcsV1GetCommitsResponseSchema = z.strictObject({
  commits: z.array(VcsV1CommitInfoSchema).exactOptional(),
})

export type VcsV1GetCommitsResponse = z.infer<typeof VcsV1GetCommitsResponseSchema>

export const VcsV1GetFileRequestSchema = z.strictObject({
  repositoryURL: z
    .string()
    .meta({ description: 'the full path to the repository' })
    .exactOptional(),
  ref: z.string().meta({ description: 'the vcs ref to get the file from' }).exactOptional(),
  localPath: z
    .string()
    .meta({ description: 'the path to the file as provided by the symbols' })
    .exactOptional(),
  rootPath: z
    .string()
    .meta({ description: 'the root path where the project lives inside the repository' })
    .exactOptional(),
  functionName: z
    .string()
    .meta({ description: 'the function name as provided by the symbols' })
    .exactOptional(),
})

export type VcsV1GetFileRequest = z.infer<typeof VcsV1GetFileRequestSchema>

export const VcsV1GetFileResponseSchema = z.strictObject({
  content: z.string().meta({ description: 'base64 content of the file' }).exactOptional(),
  URL: z.string().meta({ description: 'the full URL to the file' }).exactOptional(),
})

export type VcsV1GetFileResponse = z.infer<typeof VcsV1GetFileResponseSchema>

export const VcsV1GithubAppRequestSchema = z.strictObject({})

export type VcsV1GithubAppRequest = z.infer<typeof VcsV1GithubAppRequestSchema>

export const VcsV1GithubAppResponseSchema = z.strictObject({
  clientID: z
    .string()
    .meta({
      description:
        'clientID must be propagated when calling\n https://github.com/login/oauth/authorize in the client_id query parameter.',
    })
    .exactOptional(),
  callbackURL: z
    .string()
    .meta({
      description:
        'If callbackURL is not empty, the URL should be propagated when\n calling https://github.com/login/oauth/authorize in the\n redirect_uri query parameter.',
    })
    .exactOptional(),
})

export type VcsV1GithubAppResponse = z.infer<typeof VcsV1GithubAppResponseSchema>

export const VcsV1GithubLoginRequestSchema = z.strictObject({
  authorizationCode: z.string().exactOptional(),
})

export type VcsV1GithubLoginRequest = z.infer<typeof VcsV1GithubLoginRequestSchema>

export const VcsV1GithubLoginResponseSchema = z.strictObject({
  cookie: z
    .string()
    .meta({
      description:
        "Deprecated\n In future version, this cookie won't be sent. Now, old cookie is sent\n alongside the new expected data (token, token_expires_at and\n refresh_token_expires_at). Frontend will be responsible of computing its\n own cookie from the new data. Remove after completing\n https://github.com/grafana/explore-profiles/issues/187",
    })
    .exactOptional(),
  token: z.string().meta({ description: 'base64 encoded encrypted token' }).exactOptional(),
  tokenExpiresAt: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Unix ms timestamp of when the token expires.' })
    .exactOptional(),
  refreshTokenExpiresAt: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Unix ms timestamp of when the refresh token expires.' })
    .exactOptional(),
})

export type VcsV1GithubLoginResponse = z.infer<typeof VcsV1GithubLoginResponseSchema>

export const VcsV1GithubRefreshRequestSchema = z.strictObject({})

export type VcsV1GithubRefreshRequest = z.infer<typeof VcsV1GithubRefreshRequestSchema>

export const VcsV1GithubRefreshResponseSchema = z.strictObject({
  cookie: z
    .string()
    .meta({
      description:
        "Deprecated\n In future version, this cookie won't be sent. Now, old cookie is sent\n alongside the new expected data (token, token_expires_at and\n refresh_token_expires_at). Frontend will be responsible of computing its\n own cookie from the new data. Remove after completing\n https://github.com/grafana/explore-profiles/issues/187",
    })
    .exactOptional(),
  token: z.string().meta({ description: 'base64 encoded encrypted token' }).exactOptional(),
  tokenExpiresAt: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Unix ms timestamp of when the token expires.' })
    .exactOptional(),
  refreshTokenExpiresAt: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Unix ms timestamp of when the refresh token expires.' })
    .exactOptional(),
})

export type VcsV1GithubRefreshResponse = z.infer<typeof VcsV1GithubRefreshResponseSchema>

export const postVcsV1VCSServiceGetCommitHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: VcsV1GetCommitRequestSchema,
  response: VcsV1GetCommitResponseSchema,
})

export const postVcsV1VCSServiceGetCommitsHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: VcsV1GetCommitsRequestSchema,
  response: VcsV1GetCommitsResponseSchema,
})

export const postVcsV1VCSServiceGetFileHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: VcsV1GetFileRequestSchema,
  response: VcsV1GetFileResponseSchema,
})

export const postVcsV1VCSServiceGithubAppHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: VcsV1GithubAppRequestSchema,
  response: VcsV1GithubAppResponseSchema,
})

export const postVcsV1VCSServiceGithubLoginHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: VcsV1GithubLoginRequestSchema,
  response: VcsV1GithubLoginResponseSchema,
})

export const postVcsV1VCSServiceGithubRefreshHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: VcsV1GithubRefreshRequestSchema,
  response: VcsV1GithubRefreshResponseSchema,
})
