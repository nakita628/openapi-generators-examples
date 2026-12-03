import { t } from 'elysia'

export const _400ErrorResponseSchema = t.Object({
  error: t.Optional(
    t.UnionEnum(
      [
        'missing_parameter',
        'invalid_parameter',
        'invalid_format',
        'invalid_txnid',
        'invalid_consentid',
      ],
      { default: undefined },
    ),
  ),
  errorDescription: t.Optional(
    t.UnionEnum(
      [
        'Please provide all mandatory parameters',
        'Bad request',
        'The format parameter is invalid',
        'The txnId parameter must be in UUID format',
        'The consentId parameter must be in UUID format',
      ],
      { default: undefined },
    ),
  ),
})

export const _401ErrorResponseSchema = t.Object({
  error: t.Optional(
    t.UnionEnum(['invalid_authentication', 'invalid_authorization'], { default: undefined }),
  ),
  errorDescription: t.Optional(
    t.UnionEnum(['Authentication failed', 'You are not authorized to use this API'], {
      default: undefined,
    }),
  ),
})

export const _404ErrorResponseSchema = t.Object({
  error: t.Optional(t.UnionEnum(['record_not_found', 'url_not_found'], { default: undefined })),
  errorDescription: t.Optional(
    t.UnionEnum(['No record found', 'Your API url or path is incorrect'], { default: undefined }),
  ),
})

export const _500ErrorResponseSchema = t.Object({
  error: t.Optional(t.Literal('internal_server_error')),
  errorDescription: t.Optional(t.Literal('Internal server error')),
})

export const _502ErrorResponseSchema = t.Object({
  error: t.Optional(t.Literal('bad_gatewy')),
  errorDescription: t.Optional(t.Literal('Publisher service returned an invalid response')),
})

export const _503ErrorResponseSchema = t.Object({
  error: t.Optional(t.Literal('service_unavailable')),
  errorDescription: t.Optional(t.Literal('Publisher service is temporarily unavailable')),
})

export const _504ErrorResponseSchema = t.Object({
  error: t.Optional(t.Literal('gateway_timeout')),
  errorDescription: t.Optional(t.Literal('Publisher service did not respond in time')),
})
