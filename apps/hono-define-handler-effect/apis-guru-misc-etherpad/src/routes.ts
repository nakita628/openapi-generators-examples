import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const MessageSchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String),
  time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  userId: Schema.optionalKey(Schema.String),
  userName: Schema.optionalKey(Schema.String),
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const SessionInfoSchema = Schema.Struct({
  authorID: Schema.optionalKey(Schema.String),
  groupID: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  validUntil: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type SessionInfo = Schema.Schema.Type<typeof SessionInfoSchema>

export const UserInfoSchema = Schema.Struct({
  colorId: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type UserInfo = Schema.Schema.Type<typeof UserInfoSchema>

export const AuthorIDParamsSchema = Schema.String
export const AuthorMapperParamsSchema = Schema.String
export const DestinationIDParamsSchema = Schema.String
export const EndParamsSchema = Schema.String
export const EndRevParamsSchema = Schema.String
export const ForceParamsSchema = Schema.String
export const GroupIDParamsSchema = Schema.String
export const GroupMapperParamsSchema = Schema.String
export const HtmlParamsSchema = Schema.String
export const MsgParamsSchema = Schema.String
export const NameParamsSchema = Schema.String
export const PadIDParamsSchema = Schema.String
export const PadNameParamsSchema = Schema.String
export const PublicStatusParamsSchema = Schema.String
export const RevParamsSchema = Schema.String
export const RoIDParamsSchema = Schema.String
export const SessionIDParamsSchema = Schema.String
export const SourceIDParamsSchema = Schema.String
export const StartParamsSchema = Schema.String
export const StartRevParamsSchema = Schema.String
export const TextParamsSchema = Schema.String
export const TimeParamsSchema = Schema.String
export const ValidUntilParamsSchema = Schema.String

export const ApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        code: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
        ),
        data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['error message'] }),
        ),
      }),
    },
  },
  description: 'generic api error (code 1)',
}
export const InternalErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        code: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
        ),
        data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['internal error'] }),
        ),
      }),
    },
  },
  description: 'internal api error (code 2)',
}
export const NotFoundResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        code: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
        ),
        data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['no such function'] }),
        ),
      }),
    },
  },
  description: 'no such function (code 4)',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        code: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
        ),
        data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
        message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      }),
    },
  },
  description: 'ok (code 0)',
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        code: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4] }),
        ),
        data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['no or wrong API key'] }),
        ),
      }),
    },
  },
  description: 'no or wrong API key (code 4)',
}

export const getAppendChatMessageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
      authorID: Schema.optionalKey(Schema.String),
      time: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postAppendChatMessageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
      authorID: Schema.optionalKey(Schema.String),
      time: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getAppendTextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postAppendTextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getCheckTokenHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postCheckTokenHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getCopyPadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sourceID: Schema.optionalKey(Schema.String),
      destinationID: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postCopyPadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sourceID: Schema.optionalKey(Schema.String),
      destinationID: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getCopyPadWithoutHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sourceID: Schema.optionalKey(Schema.String),
      destinationID: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postCopyPadWithoutHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sourceID: Schema.optionalKey(Schema.String),
      destinationID: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getCreateAuthorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postCreateAuthorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getCreateAuthorIfNotExistsForHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorMapper: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postCreateAuthorIfNotExistsForHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorMapper: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getCreateDiffHTMLHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      startRev: Schema.optionalKey(Schema.String),
      endRev: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({})),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postCreateDiffHTMLHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      startRev: Schema.optionalKey(Schema.String),
      endRev: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({})),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getCreateGroupHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postCreateGroupHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getCreateGroupIfNotExistsForHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ groupMapper: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postCreateGroupIfNotExistsForHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ groupMapper: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getCreateGroupPadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupID: Schema.optionalKey(Schema.String),
      padName: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postCreateGroupPadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupID: Schema.optionalKey(Schema.String),
      padName: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getCreatePadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postCreatePadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getCreateSessionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupID: Schema.optionalKey(Schema.String),
      authorID: Schema.optionalKey(Schema.String),
      validUntil: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ sessionID: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postCreateSessionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupID: Schema.optionalKey(Schema.String),
      authorID: Schema.optionalKey(Schema.String),
      validUntil: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ sessionID: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getDeleteGroupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postDeleteGroupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getDeletePadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postDeletePadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getDeleteSessionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ sessionID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postDeleteSessionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ sessionID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getGetAttributePoolHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postGetAttributePoolHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getGetAuthorNameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({
          info: Schema.optionalKey(
            Schema.Struct({
              colorId: Schema.optionalKey(Schema.String),
              id: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
              timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postGetAuthorNameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({
          info: Schema.optionalKey(
            Schema.Struct({
              colorId: Schema.optionalKey(Schema.String),
              id: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
              timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getGetChatHeadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({
          chatHead: Schema.optionalKey(
            Schema.Struct({
              text: Schema.optionalKey(Schema.String),
              time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              userId: Schema.optionalKey(Schema.String),
              userName: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postGetChatHeadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({
          chatHead: Schema.optionalKey(
            Schema.Struct({
              text: Schema.optionalKey(Schema.String),
              time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              userId: Schema.optionalKey(Schema.String),
              userName: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getGetChatHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      start: Schema.optionalKey(Schema.String),
      end: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({
          messages: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                text: Schema.optionalKey(Schema.String),
                time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                userId: Schema.optionalKey(Schema.String),
                userName: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postGetChatHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      start: Schema.optionalKey(Schema.String),
      end: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({
          messages: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                text: Schema.optionalKey(Schema.String),
                time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                userId: Schema.optionalKey(Schema.String),
                userName: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getGetHTMLHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      rev: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ html: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postGetHTMLHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      rev: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ html: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getGetLastEditedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ lastEdited: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postGetLastEditedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ lastEdited: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getGetPadIDHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ roID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postGetPadIDHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ roID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getGetPublicStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ publicStatus: Schema.optionalKey(Schema.Boolean) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postGetPublicStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ publicStatus: Schema.optionalKey(Schema.Boolean) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getGetReadOnlyIDHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ readOnlyID: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postGetReadOnlyIDHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ readOnlyID: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getGetRevisionChangesetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      rev: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postGetRevisionChangesetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      rev: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getGetRevisionsCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ revisions: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postGetRevisionsCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ revisions: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getGetSavedRevisionsCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postGetSavedRevisionsCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getGetSessionInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ sessionID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({
          info: Schema.optionalKey(
            Schema.Struct({
              authorID: Schema.optionalKey(Schema.String),
              groupID: Schema.optionalKey(Schema.String),
              id: Schema.optionalKey(Schema.String),
              validUntil: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postGetSessionInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ sessionID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({
          info: Schema.optionalKey(
            Schema.Struct({
              authorID: Schema.optionalKey(Schema.String),
              groupID: Schema.optionalKey(Schema.String),
              id: Schema.optionalKey(Schema.String),
              validUntil: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getGetStatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postGetStatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getGetTextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      rev: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ text: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postGetTextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      rev: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({ text: Schema.optionalKey(Schema.String) })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getListAllGroupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ groupIDs: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postListAllGroupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ groupIDs: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getListAllPadsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ padIDs: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postListAllPadsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ padIDs: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getListAuthorsOfPadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ authorIDs: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postListAuthorsOfPadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ authorIDs: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getListPadsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ padIDs: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postListPadsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ padIDs: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getListPadsOfAuthorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ padIDs: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postListPadsOfAuthorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ padIDs: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getListSavedRevisionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postListSavedRevisionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getListSessionsOfAuthorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({
          sessions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                authorID: Schema.optionalKey(Schema.String),
                groupID: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                validUntil: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
        }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postListSessionsOfAuthorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ authorID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({
          sessions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                authorID: Schema.optionalKey(Schema.String),
                groupID: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                validUntil: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
        }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getListSessionsOfGroupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({
          sessions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                authorID: Schema.optionalKey(Schema.String),
                groupID: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                validUntil: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
        }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postListSessionsOfGroupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({
          sessions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                authorID: Schema.optionalKey(Schema.String),
                groupID: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                validUntil: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
        }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getMovePadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sourceID: Schema.optionalKey(Schema.String),
      destinationID: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postMovePadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sourceID: Schema.optionalKey(Schema.String),
      destinationID: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getPadUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({
          padUsers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                colorId: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
        }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postPadUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({
          padUsers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                colorId: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
        }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getPadUsersCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ padUsersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postPadUsersCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({ padUsersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getRestoreRevisionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      rev: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postRestoreRevisionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      rev: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getSaveRevisionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      rev: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postSaveRevisionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      rev: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getSendClientsMessageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      msg: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postSendClientsMessageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      msg: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getSetHTMLHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      html: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postSetHTMLHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      html: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getSetPublicStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      publicStatus: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postSetPublicStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      publicStatus: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getSetTextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postSetTextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      padID: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})
