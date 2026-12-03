import { t, type UnwrapSchema } from 'elysia'

export const ProxyModel = {
  getProxyHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.String(),
    'x-apideck-downstream-url': t.String(),
    'x-apideck-downstream-authorization': t.Optional(t.String()),
  }),
  getProxyResponse200: t.Unknown(),
  getProxyResponse401: t.Object({
    detail: t.Optional(
      t.String({
        example: 'Failed to generate valid JWT Session. Verify applicationId is correct',
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Unauthorized',
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'Unauthorized Request',
        description: 'A human-readable message providing more details about the error.',
      }),
    ),
    ref: t.Optional(
      t.String({
        example: 'https://developers.apideck.com/errors#unauthorizederror',
        description: 'Link to documentation of error type',
      }),
    ),
    status_code: t.Optional(t.Number({ example: 401, description: 'HTTP status code' })),
    type_name: t.Optional(
      t.String({ example: 'UnauthorizedError', description: 'The type of error returned' }),
    ),
  }),
  getProxyResponsedefault: t.Unknown(),
  putProxyHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.String(),
    'x-apideck-downstream-url': t.String(),
    'x-apideck-downstream-authorization': t.Optional(t.String()),
  }),
  putProxyResponse200: t.Unknown(),
  putProxyResponse401: t.Object({
    detail: t.Optional(
      t.String({
        example: 'Failed to generate valid JWT Session. Verify applicationId is correct',
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Unauthorized',
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'Unauthorized Request',
        description: 'A human-readable message providing more details about the error.',
      }),
    ),
    ref: t.Optional(
      t.String({
        example: 'https://developers.apideck.com/errors#unauthorizederror',
        description: 'Link to documentation of error type',
      }),
    ),
    status_code: t.Optional(t.Number({ example: 401, description: 'HTTP status code' })),
    type_name: t.Optional(
      t.String({ example: 'UnauthorizedError', description: 'The type of error returned' }),
    ),
  }),
  putProxyResponsedefault: t.Unknown(),
  postProxyHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.String(),
    'x-apideck-downstream-url': t.String(),
    'x-apideck-downstream-authorization': t.Optional(t.String()),
  }),
  postProxyResponse200: t.Unknown(),
  postProxyResponse401: t.Object({
    detail: t.Optional(
      t.String({
        example: 'Failed to generate valid JWT Session. Verify applicationId is correct',
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Unauthorized',
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'Unauthorized Request',
        description: 'A human-readable message providing more details about the error.',
      }),
    ),
    ref: t.Optional(
      t.String({
        example: 'https://developers.apideck.com/errors#unauthorizederror',
        description: 'Link to documentation of error type',
      }),
    ),
    status_code: t.Optional(t.Number({ example: 401, description: 'HTTP status code' })),
    type_name: t.Optional(
      t.String({ example: 'UnauthorizedError', description: 'The type of error returned' }),
    ),
  }),
  postProxyResponsedefault: t.Unknown(),
  deleteProxyHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.String(),
    'x-apideck-downstream-url': t.String(),
    'x-apideck-downstream-authorization': t.Optional(t.String()),
  }),
  deleteProxyResponse200: t.Unknown(),
  deleteProxyResponse401: t.Object({
    detail: t.Optional(
      t.String({
        example: 'Failed to generate valid JWT Session. Verify applicationId is correct',
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Unauthorized',
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'Unauthorized Request',
        description: 'A human-readable message providing more details about the error.',
      }),
    ),
    ref: t.Optional(
      t.String({
        example: 'https://developers.apideck.com/errors#unauthorizederror',
        description: 'Link to documentation of error type',
      }),
    ),
    status_code: t.Optional(t.Number({ example: 401, description: 'HTTP status code' })),
    type_name: t.Optional(
      t.String({ example: 'UnauthorizedError', description: 'The type of error returned' }),
    ),
  }),
  deleteProxyResponsedefault: t.Unknown(),
  optionsProxyHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.String(),
    'x-apideck-downstream-url': t.String(),
    'x-apideck-downstream-authorization': t.Optional(t.String()),
  }),
  optionsProxyResponse200: t.Unknown(),
  optionsProxyResponse401: t.Object({
    detail: t.Optional(
      t.String({
        example: 'Failed to generate valid JWT Session. Verify applicationId is correct',
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Unauthorized',
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'Unauthorized Request',
        description: 'A human-readable message providing more details about the error.',
      }),
    ),
    ref: t.Optional(
      t.String({
        example: 'https://developers.apideck.com/errors#unauthorizederror',
        description: 'Link to documentation of error type',
      }),
    ),
    status_code: t.Optional(t.Number({ example: 401, description: 'HTTP status code' })),
    type_name: t.Optional(
      t.String({ example: 'UnauthorizedError', description: 'The type of error returned' }),
    ),
  }),
  optionsProxyResponsedefault: t.Unknown(),
  patchProxyHeaders: t.Object({
    'x-apideck-consumer-id': t.String(),
    'x-apideck-app-id': t.String(),
    'x-apideck-service-id': t.String(),
    'x-apideck-downstream-url': t.String(),
    'x-apideck-downstream-authorization': t.Optional(t.String()),
  }),
  patchProxyResponse200: t.Unknown(),
  patchProxyResponse401: t.Object({
    detail: t.Optional(
      t.String({
        example: 'Failed to generate valid JWT Session. Verify applicationId is correct',
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Unauthorized',
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'Unauthorized Request',
        description: 'A human-readable message providing more details about the error.',
      }),
    ),
    ref: t.Optional(
      t.String({
        example: 'https://developers.apideck.com/errors#unauthorizederror',
        description: 'Link to documentation of error type',
      }),
    ),
    status_code: t.Optional(t.Number({ example: 401, description: 'HTTP status code' })),
    type_name: t.Optional(
      t.String({ example: 'UnauthorizedError', description: 'The type of error returned' }),
    ),
  }),
  patchProxyResponsedefault: t.Unknown(),
} as const

export type ProxyModel = { [k in keyof typeof ProxyModel]: UnwrapSchema<(typeof ProxyModel)[k]> }
