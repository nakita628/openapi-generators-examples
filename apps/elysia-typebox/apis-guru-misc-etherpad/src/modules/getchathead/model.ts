import { t, type UnwrapSchema } from 'elysia'

export const GetchatheadModel = {
  getChatHeadUsingGETQuery: t.Object({ padID: t.Optional(t.String()) }),
  getChatHeadUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({
        chatHead: t.Optional(
          t.Object({
            text: t.Optional(t.String()),
            time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            userId: t.Optional(t.String()),
            userName: t.Optional(t.String()),
          }),
        ),
      }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  getChatHeadUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  getChatHeadUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  getChatHeadUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  getChatHeadUsingPOSTQuery: t.Object({ padID: t.Optional(t.String()) }),
  getChatHeadUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({
        chatHead: t.Optional(
          t.Object({
            text: t.Optional(t.String()),
            time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            userId: t.Optional(t.String()),
            userName: t.Optional(t.String()),
          }),
        ),
      }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  getChatHeadUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  getChatHeadUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  getChatHeadUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type GetchatheadModel = {
  [k in keyof typeof GetchatheadModel]: UnwrapSchema<(typeof GetchatheadModel)[k]>
}
