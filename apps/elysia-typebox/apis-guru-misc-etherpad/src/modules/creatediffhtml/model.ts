import { t, type UnwrapSchema } from 'elysia'

export const CreatediffhtmlModel = {
  createDiffHTMLUsingGETQuery: t.Object({
    padID: t.Optional(t.String()),
    startRev: t.Optional(t.String()),
    endRev: t.Optional(t.String()),
  }),
  createDiffHTMLUsingGETResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({})),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  createDiffHTMLUsingGETResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  createDiffHTMLUsingGETResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  createDiffHTMLUsingGETResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
  createDiffHTMLUsingPOSTQuery: t.Object({
    padID: t.Optional(t.String()),
    startRev: t.Optional(t.String()),
    endRev: t.Optional(t.String()),
  }),
  createDiffHTMLUsingPOSTResponse200: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    data: t.Optional(t.Object({})),
    message: t.Optional(t.String({ example: 'ok' })),
  }),
  createDiffHTMLUsingPOSTResponse400: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'error message' })),
  }),
  createDiffHTMLUsingPOSTResponse401: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'no or wrong API key' })),
  }),
  createDiffHTMLUsingPOSTResponse500: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    data: t.Optional(t.Object({}, { example: null })),
    message: t.Optional(t.String({ example: 'internal error' })),
  }),
} as const

export type CreatediffhtmlModel = {
  [k in keyof typeof CreatediffhtmlModel]: UnwrapSchema<(typeof CreatediffhtmlModel)[k]>
}
