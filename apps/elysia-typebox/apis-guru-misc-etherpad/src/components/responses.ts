import { t } from 'elysia'

export const ApiErrorResponseSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  data: t.Optional(t.Object({}, { example: null })),
  message: t.Optional(t.String({ example: 'error message' })),
})

export const InternalErrorResponseSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
  data: t.Optional(t.Object({}, { example: null })),
  message: t.Optional(t.String({ example: 'internal error' })),
})

export const NotFoundResponseSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
  data: t.Optional(t.Object({}, { example: null })),
  message: t.Optional(t.String({ example: 'no such function' })),
})

export const SuccessResponseSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
  data: t.Optional(t.Object({}, { example: null })),
  message: t.Optional(t.String({ example: 'ok' })),
})

export const UnauthorizedResponseSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4 })),
  data: t.Optional(t.Object({}, { example: null })),
  message: t.Optional(t.String({ example: 'no or wrong API key' })),
})
