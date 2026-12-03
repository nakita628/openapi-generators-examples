import { t, type UnwrapSchema } from 'elysia'

export const GetsessioninfoModel = {
  getSessionInfoUsingGETQuery: t.Object({ sessionID: t.Optional(t.String()) }),
  getSessionInfoUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({
        info: t.Optional(
          t.Object({
            authorID: t.Optional(t.String()),
            groupID: t.Optional(t.String()),
            id: t.Optional(t.String()),
            validUntil: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
      }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  getSessionInfoUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  getSessionInfoUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  getSessionInfoUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  getSessionInfoUsingPOSTQuery: t.Object({ sessionID: t.Optional(t.String()) }),
  getSessionInfoUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({
        info: t.Optional(
          t.Object({
            authorID: t.Optional(t.String()),
            groupID: t.Optional(t.String()),
            id: t.Optional(t.String()),
            validUntil: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
      }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  getSessionInfoUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  getSessionInfoUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  getSessionInfoUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type GetsessioninfoModel = {
  [k in keyof typeof GetsessioninfoModel]: UnwrapSchema<(typeof GetsessioninfoModel)[k]>
}
