import { t, type UnwrapSchema } from 'elysia'

export const GetpublicstatusModel = {
  getPublicStatusUsingGETQuery: t.Object({ padID: t.Optional(t.String()) }),
  getPublicStatusUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({ publicStatus: t.Optional(t.Boolean()) })),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  getPublicStatusUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  getPublicStatusUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  getPublicStatusUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  getPublicStatusUsingPOSTQuery: t.Object({ padID: t.Optional(t.String()) }),
  getPublicStatusUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({ publicStatus: t.Optional(t.Boolean()) })),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  getPublicStatusUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  getPublicStatusUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  getPublicStatusUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type GetpublicstatusModel = {
  [k in keyof typeof GetpublicstatusModel]: UnwrapSchema<(typeof GetpublicstatusModel)[k]>
}
