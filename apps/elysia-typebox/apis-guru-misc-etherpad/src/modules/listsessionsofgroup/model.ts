import { t, type UnwrapSchema } from 'elysia'

export const ListsessionsofgroupModel = {
  listSessionsOfGroupUsingGETQuery: t.Object({ groupID: t.Optional(t.String()) }),
  listSessionsOfGroupUsingGETResponse200: t.Object({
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
  listSessionsOfGroupUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  listSessionsOfGroupUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  listSessionsOfGroupUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  listSessionsOfGroupUsingPOSTQuery: t.Object({ groupID: t.Optional(t.String()) }),
  listSessionsOfGroupUsingPOSTResponse200: t.Object({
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
  listSessionsOfGroupUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  listSessionsOfGroupUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  listSessionsOfGroupUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type ListsessionsofgroupModel = {
  [k in keyof typeof ListsessionsofgroupModel]: UnwrapSchema<(typeof ListsessionsofgroupModel)[k]>
}
