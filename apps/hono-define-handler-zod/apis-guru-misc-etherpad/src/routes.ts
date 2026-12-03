import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MessageSchema = z.object({
  text: z.string().exactOptional(),
  time: z.int().exactOptional(),
  userId: z.string().exactOptional(),
  userName: z.string().exactOptional(),
})

export type Message = z.infer<typeof MessageSchema>

export const SessionInfoSchema = z.object({
  authorID: z.string().exactOptional(),
  groupID: z.string().exactOptional(),
  id: z.string().exactOptional(),
  validUntil: z.int().exactOptional(),
})

export type SessionInfo = z.infer<typeof SessionInfoSchema>

export const UserInfoSchema = z.object({
  colorId: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  timestamp: z.int().exactOptional(),
})

export type UserInfo = z.infer<typeof UserInfoSchema>

export const AuthorIDParamsSchema = z.string()
export const AuthorMapperParamsSchema = z.string()
export const DestinationIDParamsSchema = z.string()
export const EndParamsSchema = z.string()
export const EndRevParamsSchema = z.string()
export const ForceParamsSchema = z.string()
export const GroupIDParamsSchema = z.string()
export const GroupMapperParamsSchema = z.string()
export const HtmlParamsSchema = z.string()
export const MsgParamsSchema = z.string()
export const NameParamsSchema = z.string()
export const PadIDParamsSchema = z.string()
export const PadNameParamsSchema = z.string()
export const PublicStatusParamsSchema = z.string()
export const RevParamsSchema = z.string()
export const RoIDParamsSchema = z.string()
export const SessionIDParamsSchema = z.string()
export const SourceIDParamsSchema = z.string()
export const StartParamsSchema = z.string()
export const StartRevParamsSchema = z.string()
export const TextParamsSchema = z.string()
export const TimeParamsSchema = z.string()
export const ValidUntilParamsSchema = z.string()

export const ApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
        code: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['error message'] })
          .exactOptional(),
      }),
    },
  },
  description: 'generic api error (code 1)',
}
export const InternalErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
        code: z
          .int()
          .meta({ examples: [2] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['internal error'] })
          .exactOptional(),
      }),
    },
  },
  description: 'internal api error (code 2)',
}
export const NotFoundResponse = {
  content: {
    'application/json': {
      schema: z.object({
        code: z
          .int()
          .meta({ examples: [3] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['no such function'] })
          .exactOptional(),
      }),
    },
  },
  description: 'no such function (code 4)',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    },
  },
  description: 'ok (code 0)',
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: z.object({
        code: z
          .int()
          .meta({ examples: [4] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['no or wrong API key'] })
          .exactOptional(),
      }),
    },
  },
  description: 'no or wrong API key (code 4)',
}

export const getAppendChatMessageHandler = defineHandler({
  query: z.object({
    padID: z.string().exactOptional(),
    text: z.string().exactOptional(),
    authorID: z.string().exactOptional(),
    time: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postAppendChatMessageHandler = defineHandler({
  query: z.object({
    padID: z.string().exactOptional(),
    text: z.string().exactOptional(),
    authorID: z.string().exactOptional(),
    time: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getAppendTextHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postAppendTextHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getCheckTokenHandler = defineHandler({
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postCheckTokenHandler = defineHandler({
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getCopyPadHandler = defineHandler({
  query: z.object({
    sourceID: z.string().exactOptional(),
    destinationID: z.string().exactOptional(),
    force: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postCopyPadHandler = defineHandler({
  query: z.object({
    sourceID: z.string().exactOptional(),
    destinationID: z.string().exactOptional(),
    force: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getCopyPadWithoutHistoryHandler = defineHandler({
  query: z.object({
    sourceID: z.string().exactOptional(),
    destinationID: z.string().exactOptional(),
    force: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postCopyPadWithoutHistoryHandler = defineHandler({
  query: z.object({
    sourceID: z.string().exactOptional(),
    destinationID: z.string().exactOptional(),
    force: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getCreateAuthorHandler = defineHandler({
  query: z.object({ name: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ authorID: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postCreateAuthorHandler = defineHandler({
  query: z.object({ name: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ authorID: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getCreateAuthorIfNotExistsForHandler = defineHandler({
  query: z.object({ authorMapper: z.string().exactOptional(), name: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ authorID: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postCreateAuthorIfNotExistsForHandler = defineHandler({
  query: z.object({ authorMapper: z.string().exactOptional(), name: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ authorID: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getCreateDiffHTMLHandler = defineHandler({
  query: z.object({
    padID: z.string().exactOptional(),
    startRev: z.string().exactOptional(),
    endRev: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({}).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postCreateDiffHTMLHandler = defineHandler({
  query: z.object({
    padID: z.string().exactOptional(),
    startRev: z.string().exactOptional(),
    endRev: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({}).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getCreateGroupHandler = defineHandler({
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ groupID: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postCreateGroupHandler = defineHandler({
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ groupID: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getCreateGroupIfNotExistsForHandler = defineHandler({
  query: z.object({ groupMapper: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ groupID: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postCreateGroupIfNotExistsForHandler = defineHandler({
  query: z.object({ groupMapper: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ groupID: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getCreateGroupPadHandler = defineHandler({
  query: z.object({
    groupID: z.string().exactOptional(),
    padName: z.string().exactOptional(),
    text: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postCreateGroupPadHandler = defineHandler({
  query: z.object({
    groupID: z.string().exactOptional(),
    padName: z.string().exactOptional(),
    text: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getCreatePadHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postCreatePadHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getCreateSessionHandler = defineHandler({
  query: z.object({
    groupID: z.string().exactOptional(),
    authorID: z.string().exactOptional(),
    validUntil: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ sessionID: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postCreateSessionHandler = defineHandler({
  query: z.object({
    groupID: z.string().exactOptional(),
    authorID: z.string().exactOptional(),
    validUntil: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ sessionID: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getDeleteGroupHandler = defineHandler({
  query: z.object({ groupID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postDeleteGroupHandler = defineHandler({
  query: z.object({ groupID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getDeletePadHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postDeletePadHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getDeleteSessionHandler = defineHandler({
  query: z.object({ sessionID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postDeleteSessionHandler = defineHandler({
  query: z.object({ sessionID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getGetAttributePoolHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postGetAttributePoolHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getGetAuthorNameHandler = defineHandler({
  query: z.object({ authorID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({
        info: z
          .object({
            colorId: z.string().exactOptional(),
            id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            timestamp: z.int().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postGetAuthorNameHandler = defineHandler({
  query: z.object({ authorID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({
        info: z
          .object({
            colorId: z.string().exactOptional(),
            id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            timestamp: z.int().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getGetChatHeadHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({
        chatHead: z
          .object({
            text: z.string().exactOptional(),
            time: z.int().exactOptional(),
            userId: z.string().exactOptional(),
            userName: z.string().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postGetChatHeadHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({
        chatHead: z
          .object({
            text: z.string().exactOptional(),
            time: z.int().exactOptional(),
            userId: z.string().exactOptional(),
            userName: z.string().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getGetChatHistoryHandler = defineHandler({
  query: z.object({
    padID: z.string().exactOptional(),
    start: z.string().exactOptional(),
    end: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({
        messages: z
          .array(
            z.object({
              text: z.string().exactOptional(),
              time: z.int().exactOptional(),
              userId: z.string().exactOptional(),
              userName: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postGetChatHistoryHandler = defineHandler({
  query: z.object({
    padID: z.string().exactOptional(),
    start: z.string().exactOptional(),
    end: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({
        messages: z
          .array(
            z.object({
              text: z.string().exactOptional(),
              time: z.int().exactOptional(),
              userId: z.string().exactOptional(),
              userName: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getGetHTMLHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ html: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postGetHTMLHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ html: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getGetLastEditedHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ lastEdited: z.int().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postGetLastEditedHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ lastEdited: z.int().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getGetPadIDHandler = defineHandler({
  query: z.object({ roID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postGetPadIDHandler = defineHandler({
  query: z.object({ roID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getGetPublicStatusHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ publicStatus: z.boolean().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postGetPublicStatusHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ publicStatus: z.boolean().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getGetReadOnlyIDHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ readOnlyID: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postGetReadOnlyIDHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ readOnlyID: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getGetRevisionChangesetHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postGetRevisionChangesetHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getGetRevisionsCountHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ revisions: z.int().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postGetRevisionsCountHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ revisions: z.int().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getGetSavedRevisionsCountHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postGetSavedRevisionsCountHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getGetSessionInfoHandler = defineHandler({
  query: z.object({ sessionID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({
        info: z
          .object({
            authorID: z.string().exactOptional(),
            groupID: z.string().exactOptional(),
            id: z.string().exactOptional(),
            validUntil: z.int().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postGetSessionInfoHandler = defineHandler({
  query: z.object({ sessionID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({
        info: z
          .object({
            authorID: z.string().exactOptional(),
            groupID: z.string().exactOptional(),
            id: z.string().exactOptional(),
            validUntil: z.int().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getGetStatsHandler = defineHandler({
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postGetStatsHandler = defineHandler({
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getGetTextHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ text: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postGetTextHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ text: z.string().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getListAllGroupsHandler = defineHandler({
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ groupIDs: z.array(z.string()).exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postListAllGroupsHandler = defineHandler({
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ groupIDs: z.array(z.string()).exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getListAllPadsHandler = defineHandler({
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postListAllPadsHandler = defineHandler({
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getListAuthorsOfPadHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ authorIDs: z.array(z.string()).exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postListAuthorsOfPadHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ authorIDs: z.array(z.string()).exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getListPadsHandler = defineHandler({
  query: z.object({ groupID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postListPadsHandler = defineHandler({
  query: z.object({ groupID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getListPadsOfAuthorHandler = defineHandler({
  query: z.object({ authorID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postListPadsOfAuthorHandler = defineHandler({
  query: z.object({ authorID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ padIDs: z.array(z.string()).exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getListSavedRevisionsHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postListSavedRevisionsHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getListSessionsOfAuthorHandler = defineHandler({
  query: z.object({ authorID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({
        sessions: z
          .array(
            z.object({
              authorID: z.string().exactOptional(),
              groupID: z.string().exactOptional(),
              id: z.string().exactOptional(),
              validUntil: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postListSessionsOfAuthorHandler = defineHandler({
  query: z.object({ authorID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({
        sessions: z
          .array(
            z.object({
              authorID: z.string().exactOptional(),
              groupID: z.string().exactOptional(),
              id: z.string().exactOptional(),
              validUntil: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getListSessionsOfGroupHandler = defineHandler({
  query: z.object({ groupID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({
        sessions: z
          .array(
            z.object({
              authorID: z.string().exactOptional(),
              groupID: z.string().exactOptional(),
              id: z.string().exactOptional(),
              validUntil: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postListSessionsOfGroupHandler = defineHandler({
  query: z.object({ groupID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({
        sessions: z
          .array(
            z.object({
              authorID: z.string().exactOptional(),
              groupID: z.string().exactOptional(),
              id: z.string().exactOptional(),
              validUntil: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getMovePadHandler = defineHandler({
  query: z.object({
    sourceID: z.string().exactOptional(),
    destinationID: z.string().exactOptional(),
    force: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postMovePadHandler = defineHandler({
  query: z.object({
    sourceID: z.string().exactOptional(),
    destinationID: z.string().exactOptional(),
    force: z.string().exactOptional(),
  }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getPadUsersHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({
        padUsers: z
          .array(
            z.object({
              colorId: z.string().exactOptional(),
              id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              timestamp: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postPadUsersHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({
        padUsers: z
          .array(
            z.object({
              colorId: z.string().exactOptional(),
              id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              timestamp: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getPadUsersCountHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ padUsersCount: z.int().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postPadUsersCountHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z.object({ padUsersCount: z.int().exactOptional() }).exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getRestoreRevisionHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postRestoreRevisionHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getSaveRevisionHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postSaveRevisionHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), rev: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getSendClientsMessageHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), msg: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postSendClientsMessageHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), msg: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getSetHTMLHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), html: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postSetHTMLHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), html: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getSetPublicStatusHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), publicStatus: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postSetPublicStatusHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), publicStatus: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getSetTextHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const postSetTextHandler = defineHandler({
  query: z.object({ padID: z.string().exactOptional(), text: z.string().exactOptional() }),
  response: z.object({
    code: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    data: z
      .object({})
      .meta({ examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})
