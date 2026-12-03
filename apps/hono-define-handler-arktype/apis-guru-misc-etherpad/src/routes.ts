import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const MessageSchema = type({
  'text?': 'string',
  'time?': 'number.integer',
  'userId?': 'string',
  'userName?': 'string',
})

export type Message = typeof MessageSchema.infer

export const SessionInfoSchema = type({
  'authorID?': 'string',
  'groupID?': 'string',
  'id?': 'string',
  'validUntil?': 'number.integer',
})

export type SessionInfo = typeof SessionInfoSchema.infer

export const UserInfoSchema = type({
  'colorId?': 'string',
  'id?': 'string',
  'name?': 'string',
  'timestamp?': 'number.integer',
})

export type UserInfo = typeof UserInfoSchema.infer

export const AuthorIDParamsSchema = type('string')
export const AuthorMapperParamsSchema = type('string')
export const DestinationIDParamsSchema = type('string')
export const EndParamsSchema = type('string')
export const EndRevParamsSchema = type('string')
export const ForceParamsSchema = type('string')
export const GroupIDParamsSchema = type('string')
export const GroupMapperParamsSchema = type('string')
export const HtmlParamsSchema = type('string')
export const MsgParamsSchema = type('string')
export const NameParamsSchema = type('string')
export const PadIDParamsSchema = type('string')
export const PadNameParamsSchema = type('string')
export const PublicStatusParamsSchema = type('string')
export const RevParamsSchema = type('string')
export const RoIDParamsSchema = type('string')
export const SessionIDParamsSchema = type('string')
export const SourceIDParamsSchema = type('string')
export const StartParamsSchema = type('string')
export const StartRevParamsSchema = type('string')
export const TextParamsSchema = type('string')
export const TimeParamsSchema = type('string')
export const ValidUntilParamsSchema = type('string')

export const ApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiErrorResponse = {
  content: {
    'application/json': {
      schema: type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
    },
  },
  description: 'generic api error (code 1)',
}
export const InternalErrorResponse = {
  content: {
    'application/json': {
      schema: type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
    },
  },
  description: 'internal api error (code 2)',
}
export const NotFoundResponse = {
  content: {
    'application/json': {
      schema: type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
    },
  },
  description: 'no such function (code 4)',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
    },
  },
  description: 'ok (code 0)',
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
    },
  },
  description: 'no or wrong API key (code 4)',
}

export const getAppendChatMessageHandler = defineHandler({
  query: {
    '~standard': type({
      'padID?': 'string',
      'text?': 'string',
      'authorID?': 'string',
      'time?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postAppendChatMessageHandler = defineHandler({
  query: {
    '~standard': type({
      'padID?': 'string',
      'text?': 'string',
      'authorID?': 'string',
      'time?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getAppendTextHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'text?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postAppendTextHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'text?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getCheckTokenHandler = defineHandler({
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postCheckTokenHandler = defineHandler({
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getCopyPadHandler = defineHandler({
  query: {
    '~standard': type({ 'sourceID?': 'string', 'destinationID?': 'string', 'force?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postCopyPadHandler = defineHandler({
  query: {
    '~standard': type({ 'sourceID?': 'string', 'destinationID?': 'string', 'force?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getCopyPadWithoutHistoryHandler = defineHandler({
  query: {
    '~standard': type({ 'sourceID?': 'string', 'destinationID?': 'string', 'force?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postCopyPadWithoutHistoryHandler = defineHandler({
  query: {
    '~standard': type({ 'sourceID?': 'string', 'destinationID?': 'string', 'force?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getCreateAuthorHandler = defineHandler({
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'authorID?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postCreateAuthorHandler = defineHandler({
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'authorID?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getCreateAuthorIfNotExistsForHandler = defineHandler({
  query: { '~standard': type({ 'authorMapper?': 'string', 'name?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'authorID?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postCreateAuthorIfNotExistsForHandler = defineHandler({
  query: { '~standard': type({ 'authorMapper?': 'string', 'name?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'authorID?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getCreateDiffHTMLHandler = defineHandler({
  query: {
    '~standard': type({ 'padID?': 'string', 'startRev?': 'string', 'endRev?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postCreateDiffHTMLHandler = defineHandler({
  query: {
    '~standard': type({ 'padID?': 'string', 'startRev?': 'string', 'endRev?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getCreateGroupHandler = defineHandler({
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'groupID?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postCreateGroupHandler = defineHandler({
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'groupID?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getCreateGroupIfNotExistsForHandler = defineHandler({
  query: { '~standard': type({ 'groupMapper?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'groupID?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postCreateGroupIfNotExistsForHandler = defineHandler({
  query: { '~standard': type({ 'groupMapper?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'groupID?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getCreateGroupPadHandler = defineHandler({
  query: {
    '~standard': type({ 'groupID?': 'string', 'padName?': 'string', 'text?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postCreateGroupPadHandler = defineHandler({
  query: {
    '~standard': type({ 'groupID?': 'string', 'padName?': 'string', 'text?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getCreatePadHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'text?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postCreatePadHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'text?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getCreateSessionHandler = defineHandler({
  query: {
    '~standard': type({ 'groupID?': 'string', 'authorID?': 'string', 'validUntil?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'sessionID?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postCreateSessionHandler = defineHandler({
  query: {
    '~standard': type({ 'groupID?': 'string', 'authorID?': 'string', 'validUntil?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'sessionID?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getDeleteGroupHandler = defineHandler({
  query: { '~standard': type({ 'groupID?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postDeleteGroupHandler = defineHandler({
  query: { '~standard': type({ 'groupID?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getDeletePadHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postDeletePadHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getDeleteSessionHandler = defineHandler({
  query: { '~standard': type({ 'sessionID?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postDeleteSessionHandler = defineHandler({
  query: { '~standard': type({ 'sessionID?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getGetAttributePoolHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postGetAttributePoolHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getGetAuthorNameHandler = defineHandler({
  query: { '~standard': type({ 'authorID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({
        'info?': type({
          'colorId?': 'string',
          'id?': 'string',
          'name?': 'string',
          'timestamp?': 'number.integer',
        }),
      }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postGetAuthorNameHandler = defineHandler({
  query: { '~standard': type({ 'authorID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({
        'info?': type({
          'colorId?': 'string',
          'id?': 'string',
          'name?': 'string',
          'timestamp?': 'number.integer',
        }),
      }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getGetChatHeadHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({
        'chatHead?': type({
          'text?': 'string',
          'time?': 'number.integer',
          'userId?': 'string',
          'userName?': 'string',
        }),
      }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postGetChatHeadHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({
        'chatHead?': type({
          'text?': 'string',
          'time?': 'number.integer',
          'userId?': 'string',
          'userName?': 'string',
        }),
      }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getGetChatHistoryHandler = defineHandler({
  query: {
    '~standard': type({ 'padID?': 'string', 'start?': 'string', 'end?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({
        'messages?': type(
          type({
            'text?': 'string',
            'time?': 'number.integer',
            'userId?': 'string',
            'userName?': 'string',
          }),
        ).array(),
      }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postGetChatHistoryHandler = defineHandler({
  query: {
    '~standard': type({ 'padID?': 'string', 'start?': 'string', 'end?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({
        'messages?': type(
          type({
            'text?': 'string',
            'time?': 'number.integer',
            'userId?': 'string',
            'userName?': 'string',
          }),
        ).array(),
      }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getGetHTMLHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'rev?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'html?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postGetHTMLHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'rev?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'html?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getGetLastEditedHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'lastEdited?': 'number.integer' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postGetLastEditedHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'lastEdited?': 'number.integer' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getGetPadIDHandler = defineHandler({
  query: { '~standard': type({ 'roID?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postGetPadIDHandler = defineHandler({
  query: { '~standard': type({ 'roID?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getGetPublicStatusHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'publicStatus?': 'boolean' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postGetPublicStatusHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'publicStatus?': 'boolean' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getGetReadOnlyIDHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'readOnlyID?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postGetReadOnlyIDHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'readOnlyID?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getGetRevisionChangesetHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'rev?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postGetRevisionChangesetHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'rev?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getGetRevisionsCountHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'revisions?': 'number.integer' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postGetRevisionsCountHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'revisions?': 'number.integer' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getGetSavedRevisionsCountHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postGetSavedRevisionsCountHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getGetSessionInfoHandler = defineHandler({
  query: { '~standard': type({ 'sessionID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({
        'info?': type({
          'authorID?': 'string',
          'groupID?': 'string',
          'id?': 'string',
          'validUntil?': 'number.integer',
        }),
      }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postGetSessionInfoHandler = defineHandler({
  query: { '~standard': type({ 'sessionID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({
        'info?': type({
          'authorID?': 'string',
          'groupID?': 'string',
          'id?': 'string',
          'validUntil?': 'number.integer',
        }),
      }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getGetStatsHandler = defineHandler({
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postGetStatsHandler = defineHandler({
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getGetTextHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'rev?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'text?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postGetTextHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'rev?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'text?': 'string' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getListAllGroupsHandler = defineHandler({
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'groupIDs?': 'string[]' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postListAllGroupsHandler = defineHandler({
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'groupIDs?': 'string[]' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getListAllPadsHandler = defineHandler({
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'padIDs?': 'string[]' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postListAllPadsHandler = defineHandler({
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'padIDs?': 'string[]' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getListAuthorsOfPadHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'authorIDs?': 'string[]' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postListAuthorsOfPadHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'authorIDs?': 'string[]' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getListPadsHandler = defineHandler({
  query: { '~standard': type({ 'groupID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'padIDs?': 'string[]' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postListPadsHandler = defineHandler({
  query: { '~standard': type({ 'groupID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'padIDs?': 'string[]' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getListPadsOfAuthorHandler = defineHandler({
  query: { '~standard': type({ 'authorID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'padIDs?': 'string[]' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postListPadsOfAuthorHandler = defineHandler({
  query: { '~standard': type({ 'authorID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'padIDs?': 'string[]' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getListSavedRevisionsHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postListSavedRevisionsHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getListSessionsOfAuthorHandler = defineHandler({
  query: { '~standard': type({ 'authorID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({
        'sessions?': type(
          type({
            'authorID?': 'string',
            'groupID?': 'string',
            'id?': 'string',
            'validUntil?': 'number.integer',
          }),
        ).array(),
      }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postListSessionsOfAuthorHandler = defineHandler({
  query: { '~standard': type({ 'authorID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({
        'sessions?': type(
          type({
            'authorID?': 'string',
            'groupID?': 'string',
            'id?': 'string',
            'validUntil?': 'number.integer',
          }),
        ).array(),
      }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getListSessionsOfGroupHandler = defineHandler({
  query: { '~standard': type({ 'groupID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({
        'sessions?': type(
          type({
            'authorID?': 'string',
            'groupID?': 'string',
            'id?': 'string',
            'validUntil?': 'number.integer',
          }),
        ).array(),
      }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postListSessionsOfGroupHandler = defineHandler({
  query: { '~standard': type({ 'groupID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({
        'sessions?': type(
          type({
            'authorID?': 'string',
            'groupID?': 'string',
            'id?': 'string',
            'validUntil?': 'number.integer',
          }),
        ).array(),
      }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getMovePadHandler = defineHandler({
  query: {
    '~standard': type({ 'sourceID?': 'string', 'destinationID?': 'string', 'force?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postMovePadHandler = defineHandler({
  query: {
    '~standard': type({ 'sourceID?': 'string', 'destinationID?': 'string', 'force?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getPadUsersHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({
        'padUsers?': type(
          type({
            'colorId?': 'string',
            'id?': 'string',
            'name?': 'string',
            'timestamp?': 'number.integer',
          }),
        ).array(),
      }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postPadUsersHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({
        'padUsers?': type(
          type({
            'colorId?': 'string',
            'id?': 'string',
            'name?': 'string',
            'timestamp?': 'number.integer',
          }),
        ).array(),
      }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getPadUsersCountHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'padUsersCount?': 'number.integer' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const postPadUsersCountHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'code?': 'number.integer',
      'data?': type({ 'padUsersCount?': 'number.integer' }),
      'message?': 'string',
    })['~standard'],
  },
})

export const getRestoreRevisionHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'rev?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postRestoreRevisionHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'rev?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getSaveRevisionHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'rev?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postSaveRevisionHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'rev?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getSendClientsMessageHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'msg?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postSendClientsMessageHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'msg?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getSetHTMLHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'html?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postSetHTMLHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'html?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getSetPublicStatusHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'publicStatus?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postSetPublicStatusHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'publicStatus?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const getSetTextHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'text?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})

export const postSetTextHandler = defineHandler({
  query: { '~standard': type({ 'padID?': 'string', 'text?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' })[
      '~standard'
    ],
  },
})
