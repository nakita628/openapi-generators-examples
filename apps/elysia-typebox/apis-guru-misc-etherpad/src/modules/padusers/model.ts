import { t, type UnwrapSchema } from 'elysia'

export const PadusersModel = {
  padUsersUsingGETQuery: t.Object({ padID: t.Optional(t.String()) }),
  padUsersUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({
        padUsers: t.Optional(
          t.Array(
            t.Object({
              colorId: t.Optional(t.String()),
              id: t.Optional(t.String()),
              name: t.Optional(t.String()),
              timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
        ),
      }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  padUsersUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  padUsersUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  padUsersUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  padUsersUsingPOSTQuery: t.Object({ padID: t.Optional(t.String()) }),
  padUsersUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({
        padUsers: t.Optional(
          t.Array(
            t.Object({
              colorId: t.Optional(t.String()),
              id: t.Optional(t.String()),
              name: t.Optional(t.String()),
              timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
        ),
      }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  padUsersUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  padUsersUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  padUsersUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type PadusersModel = {
  [k in keyof typeof PadusersModel]: UnwrapSchema<(typeof PadusersModel)[k]>
}
