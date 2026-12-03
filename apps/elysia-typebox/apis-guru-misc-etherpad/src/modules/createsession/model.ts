import { t, type UnwrapSchema } from 'elysia'

export const CreatesessionModel = {
  createSessionUsingGETQuery: t.Object({
    groupID: t.Optional(t.String()),
    authorID: t.Optional(t.String()),
    validUntil: t.Optional(t.String()),
  }),
  createSessionUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({ sessionID: t.Optional(t.String()) })),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  createSessionUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  createSessionUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  createSessionUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  createSessionUsingPOSTQuery: t.Object({
    groupID: t.Optional(t.String()),
    authorID: t.Optional(t.String()),
    validUntil: t.Optional(t.String()),
  }),
  createSessionUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({ sessionID: t.Optional(t.String()) })),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  createSessionUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  createSessionUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  createSessionUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type CreatesessionModel = {
  [k in keyof typeof CreatesessionModel]: UnwrapSchema<(typeof CreatesessionModel)[k]>
}
