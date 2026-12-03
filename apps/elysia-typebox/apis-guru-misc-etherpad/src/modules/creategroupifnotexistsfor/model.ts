import { t, type UnwrapSchema } from 'elysia'

export const CreategroupifnotexistsforModel = {
  createGroupIfNotExistsForUsingGETQuery: t.Object({ groupMapper: t.Optional(t.String()) }),
  createGroupIfNotExistsForUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({ groupID: t.Optional(t.String()) })),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  createGroupIfNotExistsForUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  createGroupIfNotExistsForUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  createGroupIfNotExistsForUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  createGroupIfNotExistsForUsingPOSTQuery: t.Object({ groupMapper: t.Optional(t.String()) }),
  createGroupIfNotExistsForUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({ groupID: t.Optional(t.String()) })),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  createGroupIfNotExistsForUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  createGroupIfNotExistsForUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  createGroupIfNotExistsForUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type CreategroupifnotexistsforModel = {
  [k in keyof typeof CreategroupifnotexistsforModel]: UnwrapSchema<
    (typeof CreategroupifnotexistsforModel)[k]
  >
}
