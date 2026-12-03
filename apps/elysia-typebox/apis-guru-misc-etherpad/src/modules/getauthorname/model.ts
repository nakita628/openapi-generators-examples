import { t, type UnwrapSchema } from 'elysia'

export const GetauthornameModel = {
  getAuthorNameUsingGETQuery: t.Object({ authorID: t.Optional(t.String()) }),
  getAuthorNameUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({
        info: t.Optional(
          t.Object({
            colorId: t.Optional(t.String()),
            id: t.Optional(t.String()),
            name: t.Optional(t.String()),
            timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
      }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  getAuthorNameUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  getAuthorNameUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  getAuthorNameUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  getAuthorNameUsingPOSTQuery: t.Object({ authorID: t.Optional(t.String()) }),
  getAuthorNameUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({
        info: t.Optional(
          t.Object({
            colorId: t.Optional(t.String()),
            id: t.Optional(t.String()),
            name: t.Optional(t.String()),
            timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
      }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  getAuthorNameUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  getAuthorNameUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  getAuthorNameUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type GetauthornameModel = {
  [k in keyof typeof GetauthornameModel]: UnwrapSchema<(typeof GetauthornameModel)[k]>
}
