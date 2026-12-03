import { t, type UnwrapSchema } from 'elysia'

export const GetchathistoryModel = {
  getChatHistoryUsingGETQuery: t.Object({
    padID: t.Optional(t.String()),
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
  }),
  getChatHistoryUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({
        messages: t.Optional(
          t.Array(
            t.Object({
              text: t.Optional(t.String()),
              time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              userId: t.Optional(t.String()),
              userName: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  getChatHistoryUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  getChatHistoryUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  getChatHistoryUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  getChatHistoryUsingPOSTQuery: t.Object({
    padID: t.Optional(t.String()),
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
  }),
  getChatHistoryUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({
        messages: t.Optional(
          t.Array(
            t.Object({
              text: t.Optional(t.String()),
              time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              userId: t.Optional(t.String()),
              userName: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  getChatHistoryUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  getChatHistoryUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  getChatHistoryUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type GetchathistoryModel = {
  [k in keyof typeof GetchathistoryModel]: UnwrapSchema<(typeof GetchathistoryModel)[k]>
}
