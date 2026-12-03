import { t, type UnwrapSchema } from 'elysia'

export const GetlasteditedModel = {
  getLastEditedUsingGETQuery: t.Object({ padID: t.Optional(t.String()) }),
  getLastEditedUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({ lastEdited: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  getLastEditedUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  getLastEditedUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  getLastEditedUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  getLastEditedUsingPOSTQuery: t.Object({ padID: t.Optional(t.String()) }),
  getLastEditedUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(
      t.Object({ lastEdited: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  getLastEditedUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  getLastEditedUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  getLastEditedUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type GetlasteditedModel = {
  [k in keyof typeof GetlasteditedModel]: UnwrapSchema<(typeof GetlasteditedModel)[k]>
}
