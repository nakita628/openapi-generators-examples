import { t } from 'elysia'

export const InvalidRequestResponseSchema = t.Object({
  code: t.Number({
    example: 400,
    description: 'Either specific error code in case of invalid request or http status code',
  }),
  message: t.String({ description: 'Message describing error' }),
  stacktraces: t.Optional(
    t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
  ),
})

export const NotFoundResponseSchema = t.Object({
  code: t.Number({
    example: 404,
    description: 'Either specific error code in case of invalid request or http status code',
  }),
  message: t.String({ description: 'Message describing error' }),
  stacktraces: t.Optional(
    t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
  ),
})

export const NotAcceptableResponseSchema = t.Object({
  code: t.Number({
    example: 406,
    description:
      'The media type in "Accept" header is unsupported, and the request has been rejected. This occurs when the server cannot produce a response in the format accepted by the client.',
  }),
  message: t.String({ description: 'Message describing error' }),
  stacktraces: t.Optional(
    t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
  ),
})

export const UnsupportedMediaTypeResponseSchema = t.Object({
  code: t.Number({
    example: 415,
    description:
      'The media type in "Content-Type" header is unsupported, and the request has been rejected. This occurs when a HTTP request supplies a payload in a content-type that the server is not able to handle.',
  }),
  message: t.String({ description: 'Message describing error' }),
  stacktraces: t.Optional(
    t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
  ),
})

export const InternalErrorResponseSchema = t.Object({
  code: t.Number({
    example: 500,
    description: 'Either specific error code in case of invalid request or http status code',
  }),
  message: t.String({ description: 'Message describing error' }),
  stacktraces: t.Optional(
    t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
  ),
})

export const NotImplementedErrorResponseSchema = t.Object({
  code: t.Number({
    example: 501,
    description: 'Either specific error code in case of invalid request or http status code',
  }),
  message: t.String({ description: 'Message describing error' }),
  stacktraces: t.Optional(
    t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
  ),
})

export const CurrentlySyncingResponseSchema = t.Object({
  code: t.Number({
    example: 503,
    description: 'Either specific error code in case of invalid request or http status code',
  }),
  message: t.String({ description: 'Message describing error' }),
  stacktraces: t.Optional(
    t.Array(t.String(), { description: 'Optional stacktraces, sent when node is in debug mode' }),
  ),
})
