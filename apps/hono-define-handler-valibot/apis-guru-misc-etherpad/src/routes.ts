import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MessageSchema = v.partial(
  v.object({
    text: v.string(),
    time: v.pipe(v.number(), v.integer()),
    userId: v.string(),
    userName: v.string(),
  }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const SessionInfoSchema = v.partial(
  v.object({
    authorID: v.string(),
    groupID: v.string(),
    id: v.string(),
    validUntil: v.pipe(v.number(), v.integer()),
  }),
)

export type SessionInfo = v.InferOutput<typeof SessionInfoSchema>

export const UserInfoSchema = v.partial(
  v.object({
    colorId: v.string(),
    id: v.string(),
    name: v.string(),
    timestamp: v.pipe(v.number(), v.integer()),
  }),
)

export type UserInfo = v.InferOutput<typeof UserInfoSchema>

export const AuthorIDParamsSchema = v.string()
export const AuthorMapperParamsSchema = v.string()
export const DestinationIDParamsSchema = v.string()
export const EndParamsSchema = v.string()
export const EndRevParamsSchema = v.string()
export const ForceParamsSchema = v.string()
export const GroupIDParamsSchema = v.string()
export const GroupMapperParamsSchema = v.string()
export const HtmlParamsSchema = v.string()
export const MsgParamsSchema = v.string()
export const NameParamsSchema = v.string()
export const PadIDParamsSchema = v.string()
export const PadNameParamsSchema = v.string()
export const PublicStatusParamsSchema = v.string()
export const RevParamsSchema = v.string()
export const RoIDParamsSchema = v.string()
export const SessionIDParamsSchema = v.string()
export const SourceIDParamsSchema = v.string()
export const StartParamsSchema = v.string()
export const StartRevParamsSchema = v.string()
export const TextParamsSchema = v.string()
export const TimeParamsSchema = v.string()
export const ValidUntilParamsSchema = v.string()

export const ApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiErrorResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['error message'] })),
        }),
      ),
    },
  },
  description: 'generic api error (code 1)',
}
export const InternalErrorResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['internal error'] })),
        }),
      ),
    },
  },
  description: 'internal api error (code 2)',
}
export const NotFoundResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['no such function'] })),
        }),
      ),
    },
  },
  description: 'no such function (code 4)',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    },
  },
  description: 'ok (code 0)',
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['no or wrong API key'] })),
        }),
      ),
    },
  },
  description: 'no or wrong API key (code 4)',
}

export const getAppendChatMessageHandler = defineHandler({
  query: v.partial(
    v.object({ padID: v.string(), text: v.string(), authorID: v.string(), time: v.string() }),
  ),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postAppendChatMessageHandler = defineHandler({
  query: v.partial(
    v.object({ padID: v.string(), text: v.string(), authorID: v.string(), time: v.string() }),
  ),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getAppendTextHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), text: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postAppendTextHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), text: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getCheckTokenHandler = defineHandler({
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postCheckTokenHandler = defineHandler({
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getCopyPadHandler = defineHandler({
  query: v.partial(
    v.object({ sourceID: v.string(), destinationID: v.string(), force: v.string() }),
  ),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postCopyPadHandler = defineHandler({
  query: v.partial(
    v.object({ sourceID: v.string(), destinationID: v.string(), force: v.string() }),
  ),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getCopyPadWithoutHistoryHandler = defineHandler({
  query: v.partial(
    v.object({ sourceID: v.string(), destinationID: v.string(), force: v.string() }),
  ),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postCopyPadWithoutHistoryHandler = defineHandler({
  query: v.partial(
    v.object({ sourceID: v.string(), destinationID: v.string(), force: v.string() }),
  ),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getCreateAuthorHandler = defineHandler({
  query: v.partial(v.object({ name: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ authorID: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postCreateAuthorHandler = defineHandler({
  query: v.partial(v.object({ name: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ authorID: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getCreateAuthorIfNotExistsForHandler = defineHandler({
  query: v.partial(v.object({ authorMapper: v.string(), name: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ authorID: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postCreateAuthorIfNotExistsForHandler = defineHandler({
  query: v.partial(v.object({ authorMapper: v.string(), name: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ authorID: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getCreateDiffHTMLHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), startRev: v.string(), endRev: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({})),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postCreateDiffHTMLHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), startRev: v.string(), endRev: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({})),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getCreateGroupHandler = defineHandler({
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ groupID: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postCreateGroupHandler = defineHandler({
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ groupID: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getCreateGroupIfNotExistsForHandler = defineHandler({
  query: v.partial(v.object({ groupMapper: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ groupID: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postCreateGroupIfNotExistsForHandler = defineHandler({
  query: v.partial(v.object({ groupMapper: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ groupID: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getCreateGroupPadHandler = defineHandler({
  query: v.partial(v.object({ groupID: v.string(), padName: v.string(), text: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postCreateGroupPadHandler = defineHandler({
  query: v.partial(v.object({ groupID: v.string(), padName: v.string(), text: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getCreatePadHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), text: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postCreatePadHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), text: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getCreateSessionHandler = defineHandler({
  query: v.partial(v.object({ groupID: v.string(), authorID: v.string(), validUntil: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ sessionID: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postCreateSessionHandler = defineHandler({
  query: v.partial(v.object({ groupID: v.string(), authorID: v.string(), validUntil: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ sessionID: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getDeleteGroupHandler = defineHandler({
  query: v.partial(v.object({ groupID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postDeleteGroupHandler = defineHandler({
  query: v.partial(v.object({ groupID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getDeletePadHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postDeletePadHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getDeleteSessionHandler = defineHandler({
  query: v.partial(v.object({ sessionID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postDeleteSessionHandler = defineHandler({
  query: v.partial(v.object({ sessionID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getGetAttributePoolHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postGetAttributePoolHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getGetAuthorNameHandler = defineHandler({
  query: v.partial(v.object({ authorID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(
        v.object({
          info: v.partial(
            v.object({
              colorId: v.string(),
              id: v.string(),
              name: v.string(),
              timestamp: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postGetAuthorNameHandler = defineHandler({
  query: v.partial(v.object({ authorID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(
        v.object({
          info: v.partial(
            v.object({
              colorId: v.string(),
              id: v.string(),
              name: v.string(),
              timestamp: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getGetChatHeadHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(
        v.object({
          chatHead: v.partial(
            v.object({
              text: v.string(),
              time: v.pipe(v.number(), v.integer()),
              userId: v.string(),
              userName: v.string(),
            }),
          ),
        }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postGetChatHeadHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(
        v.object({
          chatHead: v.partial(
            v.object({
              text: v.string(),
              time: v.pipe(v.number(), v.integer()),
              userId: v.string(),
              userName: v.string(),
            }),
          ),
        }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getGetChatHistoryHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), start: v.string(), end: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                text: v.string(),
                time: v.pipe(v.number(), v.integer()),
                userId: v.string(),
                userName: v.string(),
              }),
            ),
          ),
        }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postGetChatHistoryHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), start: v.string(), end: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                text: v.string(),
                time: v.pipe(v.number(), v.integer()),
                userId: v.string(),
                userName: v.string(),
              }),
            ),
          ),
        }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getGetHTMLHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), rev: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ html: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postGetHTMLHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), rev: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ html: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getGetLastEditedHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ lastEdited: v.pipe(v.number(), v.integer()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postGetLastEditedHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ lastEdited: v.pipe(v.number(), v.integer()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getGetPadIDHandler = defineHandler({
  query: v.partial(v.object({ roID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postGetPadIDHandler = defineHandler({
  query: v.partial(v.object({ roID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getGetPublicStatusHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ publicStatus: v.boolean() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postGetPublicStatusHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ publicStatus: v.boolean() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getGetReadOnlyIDHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ readOnlyID: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postGetReadOnlyIDHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ readOnlyID: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getGetRevisionChangesetHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), rev: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postGetRevisionChangesetHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), rev: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getGetRevisionsCountHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ revisions: v.pipe(v.number(), v.integer()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postGetRevisionsCountHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ revisions: v.pipe(v.number(), v.integer()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getGetSavedRevisionsCountHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postGetSavedRevisionsCountHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getGetSessionInfoHandler = defineHandler({
  query: v.partial(v.object({ sessionID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(
        v.object({
          info: v.partial(
            v.object({
              authorID: v.string(),
              groupID: v.string(),
              id: v.string(),
              validUntil: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postGetSessionInfoHandler = defineHandler({
  query: v.partial(v.object({ sessionID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(
        v.object({
          info: v.partial(
            v.object({
              authorID: v.string(),
              groupID: v.string(),
              id: v.string(),
              validUntil: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getGetStatsHandler = defineHandler({
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postGetStatsHandler = defineHandler({
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getGetTextHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), rev: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ text: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postGetTextHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), rev: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ text: v.string() })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getListAllGroupsHandler = defineHandler({
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ groupIDs: v.array(v.string()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postListAllGroupsHandler = defineHandler({
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ groupIDs: v.array(v.string()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getListAllPadsHandler = defineHandler({
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ padIDs: v.array(v.string()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postListAllPadsHandler = defineHandler({
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ padIDs: v.array(v.string()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getListAuthorsOfPadHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ authorIDs: v.array(v.string()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postListAuthorsOfPadHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ authorIDs: v.array(v.string()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getListPadsHandler = defineHandler({
  query: v.partial(v.object({ groupID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ padIDs: v.array(v.string()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postListPadsHandler = defineHandler({
  query: v.partial(v.object({ groupID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ padIDs: v.array(v.string()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getListPadsOfAuthorHandler = defineHandler({
  query: v.partial(v.object({ authorID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ padIDs: v.array(v.string()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postListPadsOfAuthorHandler = defineHandler({
  query: v.partial(v.object({ authorID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ padIDs: v.array(v.string()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getListSavedRevisionsHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postListSavedRevisionsHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getListSessionsOfAuthorHandler = defineHandler({
  query: v.partial(v.object({ authorID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(
        v.object({
          sessions: v.array(
            v.partial(
              v.object({
                authorID: v.string(),
                groupID: v.string(),
                id: v.string(),
                validUntil: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postListSessionsOfAuthorHandler = defineHandler({
  query: v.partial(v.object({ authorID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(
        v.object({
          sessions: v.array(
            v.partial(
              v.object({
                authorID: v.string(),
                groupID: v.string(),
                id: v.string(),
                validUntil: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getListSessionsOfGroupHandler = defineHandler({
  query: v.partial(v.object({ groupID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(
        v.object({
          sessions: v.array(
            v.partial(
              v.object({
                authorID: v.string(),
                groupID: v.string(),
                id: v.string(),
                validUntil: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postListSessionsOfGroupHandler = defineHandler({
  query: v.partial(v.object({ groupID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(
        v.object({
          sessions: v.array(
            v.partial(
              v.object({
                authorID: v.string(),
                groupID: v.string(),
                id: v.string(),
                validUntil: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getMovePadHandler = defineHandler({
  query: v.partial(
    v.object({ sourceID: v.string(), destinationID: v.string(), force: v.string() }),
  ),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postMovePadHandler = defineHandler({
  query: v.partial(
    v.object({ sourceID: v.string(), destinationID: v.string(), force: v.string() }),
  ),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getPadUsersHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(
        v.object({
          padUsers: v.array(
            v.partial(
              v.object({
                colorId: v.string(),
                id: v.string(),
                name: v.string(),
                timestamp: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postPadUsersHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(
        v.object({
          padUsers: v.array(
            v.partial(
              v.object({
                colorId: v.string(),
                id: v.string(),
                name: v.string(),
                timestamp: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        }),
      ),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getPadUsersCountHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ padUsersCount: v.pipe(v.number(), v.integer()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postPadUsersCountHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.partial(v.object({ padUsersCount: v.pipe(v.number(), v.integer()) })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getRestoreRevisionHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), rev: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postRestoreRevisionHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), rev: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getSaveRevisionHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), rev: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postSaveRevisionHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), rev: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getSendClientsMessageHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), msg: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postSendClientsMessageHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), msg: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getSetHTMLHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), html: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postSetHTMLHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), html: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getSetPublicStatusHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), publicStatus: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postSetPublicStatusHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), publicStatus: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const getSetTextHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), text: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})

export const postSetTextHandler = defineHandler({
  query: v.partial(v.object({ padID: v.string(), text: v.string() })),
  response: v.partial(
    v.object({
      code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
    }),
  ),
})
