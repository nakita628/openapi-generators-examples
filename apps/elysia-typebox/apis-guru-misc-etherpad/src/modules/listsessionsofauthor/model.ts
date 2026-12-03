import { t, type UnwrapSchema } from 'elysia'

export const ListsessionsofauthorModel = {
  listSessionsOfAuthorUsingGETQuery: t.Object({ authorID: t.Optional(t.String()) }),
  listSessionsOfAuthorUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({
        sessions: t.Optional(
          t.Array(
            t.Object({
              authorID: t.Optional(t.String()),
              groupID: t.Optional(t.String()),
              id: t.Optional(t.String()),
              validUntil: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
        ),
      }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  listSessionsOfAuthorUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  listSessionsOfAuthorUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  listSessionsOfAuthorUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  listSessionsOfAuthorUsingPOSTQuery: t.Object({ authorID: t.Optional(t.String()) }),
  listSessionsOfAuthorUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({
        sessions: t.Optional(
          t.Array(
            t.Object({
              authorID: t.Optional(t.String()),
              groupID: t.Optional(t.String()),
              id: t.Optional(t.String()),
              validUntil: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
        ),
      }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  listSessionsOfAuthorUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  listSessionsOfAuthorUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  listSessionsOfAuthorUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type ListsessionsofauthorModel = {
  [k in keyof typeof ListsessionsofauthorModel]: UnwrapSchema<(typeof ListsessionsofauthorModel)[k]>
}
