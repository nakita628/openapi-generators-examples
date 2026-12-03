import { t, type UnwrapSchema } from 'elysia'

export const ListpadsofauthorModel = {
  listPadsOfAuthorUsingGETQuery: t.Object({ authorID: t.Optional(t.String()) }),
  listPadsOfAuthorUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({ padIDs: t.Optional(t.Array(t.String())) })),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  listPadsOfAuthorUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  listPadsOfAuthorUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  listPadsOfAuthorUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  listPadsOfAuthorUsingPOSTQuery: t.Object({ authorID: t.Optional(t.String()) }),
  listPadsOfAuthorUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({ padIDs: t.Optional(t.Array(t.String())) })),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  listPadsOfAuthorUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  listPadsOfAuthorUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  listPadsOfAuthorUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type ListpadsofauthorModel = {
  [k in keyof typeof ListpadsofauthorModel]: UnwrapSchema<(typeof ListpadsofauthorModel)[k]>
}
