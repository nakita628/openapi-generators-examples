import { t, type UnwrapSchema } from 'elysia'

export const ListauthorsofpadModel = {
  listAuthorsOfPadUsingGETQuery: t.Object({ padID: t.Optional(t.String()) }),
  listAuthorsOfPadUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({ authorIDs: t.Optional(t.Array(t.String())) })),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  listAuthorsOfPadUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  listAuthorsOfPadUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  listAuthorsOfPadUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  listAuthorsOfPadUsingPOSTQuery: t.Object({ padID: t.Optional(t.String()) }),
  listAuthorsOfPadUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({ authorIDs: t.Optional(t.Array(t.String())) })),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  listAuthorsOfPadUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  listAuthorsOfPadUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  listAuthorsOfPadUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type ListauthorsofpadModel = {
  [k in keyof typeof ListauthorsofpadModel]: UnwrapSchema<(typeof ListauthorsofpadModel)[k]>
}
