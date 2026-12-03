import { t, type UnwrapSchema } from 'elysia'

export const AppendchatmessageModel = {
  appendChatMessageUsingGETQuery: t.Object({
    padID: t.Optional(t.String()),
    text: t.Optional(t.String()),
    authorID: t.Optional(t.String()),
    time: t.Optional(t.String()),
  }),
  appendChatMessageUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  appendChatMessageUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  appendChatMessageUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  appendChatMessageUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  appendChatMessageUsingPOSTQuery: t.Object({
    padID: t.Optional(t.String()),
    text: t.Optional(t.String()),
    authorID: t.Optional(t.String()),
    time: t.Optional(t.String()),
  }),
  appendChatMessageUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  appendChatMessageUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  appendChatMessageUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  appendChatMessageUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type AppendchatmessageModel = {
  [k in keyof typeof AppendchatmessageModel]: UnwrapSchema<(typeof AppendchatmessageModel)[k]>
}
