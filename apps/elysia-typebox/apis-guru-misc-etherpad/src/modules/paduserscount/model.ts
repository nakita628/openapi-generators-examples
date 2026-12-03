import { t, type UnwrapSchema } from 'elysia'

export const PaduserscountModel = {
  padUsersCountUsingGETQuery: t.Object({ padID: t.Optional(t.String()) }),
  padUsersCountUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({ padUsersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  padUsersCountUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  padUsersCountUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  padUsersCountUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  padUsersCountUsingPOSTQuery: t.Object({ padID: t.Optional(t.String()) }),
  padUsersCountUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({ padUsersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  padUsersCountUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  padUsersCountUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  padUsersCountUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type PaduserscountModel = {
  [k in keyof typeof PaduserscountModel]: UnwrapSchema<(typeof PaduserscountModel)[k]>
}
