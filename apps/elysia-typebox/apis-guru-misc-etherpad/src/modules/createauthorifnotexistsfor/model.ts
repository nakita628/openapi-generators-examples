import { t, type UnwrapSchema } from 'elysia'

export const CreateauthorifnotexistsforModel = {
  createAuthorIfNotExistsForUsingGETQuery: t.Object({
    authorMapper: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  createAuthorIfNotExistsForUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({ authorID: t.Optional(t.String()) })),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  createAuthorIfNotExistsForUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  createAuthorIfNotExistsForUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  createAuthorIfNotExistsForUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  createAuthorIfNotExistsForUsingPOSTQuery: t.Object({
    authorMapper: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  createAuthorIfNotExistsForUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({ authorID: t.Optional(t.String()) })),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  createAuthorIfNotExistsForUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  createAuthorIfNotExistsForUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  createAuthorIfNotExistsForUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type CreateauthorifnotexistsforModel = {
  [k in keyof typeof CreateauthorifnotexistsforModel]: UnwrapSchema<
    (typeof CreateauthorifnotexistsforModel)[k]
  >
}
