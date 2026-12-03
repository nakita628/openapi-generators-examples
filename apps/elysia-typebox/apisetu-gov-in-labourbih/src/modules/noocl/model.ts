import { t, type UnwrapSchema } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'

export const NooclModel = {
  nooclBody: t.Object({
    certificateParameters: t.Optional(
      t.Object({
        RefNo: t.String({ example: 'BRRC/2018/236543', description: 'Reference No.' }),
        TokenNo: t.String({
          example:
            'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if token number is less than 8 chars',
          description: 'Token ID',
        }),
      }),
    ),
    consentArtifact: t.Optional(ConsentArtifactSchemaSchema),
    format: t.Literal('pdf', { description: 'The format of the certificate in response.' }),
    txnId: t.String({
      format: 'uuid',
      example: 'f7f1469c-29b0-4325-9dfc-c567200a70f7',
      description:
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
    }),
  }),
  nooclResponse400: t.Object({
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
  }),
  nooclResponse401: t.Object({
    error: t.Optional(
      t.UnionEnum(['invalid_authentication', 'invalid_authorization'], { default: undefined }),
    ),
    errorDescription: t.Optional(
      t.UnionEnum(['Authentication failed', 'You are not authorized to use this API'], {
        default: undefined,
      }),
    ),
  }),
  nooclResponse404: t.Object({
    error: t.Optional(t.UnionEnum(['record_not_found', 'url_not_found'], { default: undefined })),
    errorDescription: t.Optional(
      t.UnionEnum(['No record found', 'Your API url or path is incorrect'], { default: undefined }),
    ),
  }),
  nooclResponse500: t.Object({
    error: t.Optional(t.Literal('internal_server_error')),
    errorDescription: t.Optional(t.Literal('Internal server error')),
  }),
  nooclResponse502: t.Object({
    error: t.Optional(t.Literal('bad_gatewy')),
    errorDescription: t.Optional(t.Literal('Publisher service returned an invalid response')),
  }),
  nooclResponse503: t.Object({
    error: t.Optional(t.Literal('service_unavailable')),
    errorDescription: t.Optional(t.Literal('Publisher service is temporarily unavailable')),
  }),
  nooclResponse504: t.Object({
    error: t.Optional(t.Literal('gateway_timeout')),
    errorDescription: t.Optional(t.Literal('Publisher service did not respond in time')),
  }),
} as const

export type NooclModel = { [k in keyof typeof NooclModel]: UnwrapSchema<(typeof NooclModel)[k]> }
