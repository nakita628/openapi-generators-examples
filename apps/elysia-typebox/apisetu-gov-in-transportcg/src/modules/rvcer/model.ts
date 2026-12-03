import { t, type UnwrapSchema } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'

export const RvcerModel = {
  rvcerBody: t.Object({
    certificateParameters: t.Optional(
      t.Object({
        FullName: t.String({ example: 'Sunil Kumar', description: 'Full name' }),
        UID: t.String({ example: '123412341234', description: 'Aadhaar number' }),
        chasis_no: t.String({
          example: 'MBLKC12EFBGJ08420. As per your Vehicle Registration Certificate.',
          description: 'Chassis No',
        }),
        reg_no: t.String({
          example: 'DL01AA0101. As per your Vehicle Registration Certificate.',
          description: 'Registration No',
        }),
      }),
    ),
    consentArtifact: t.Optional(ConsentArtifactSchemaSchema),
    format: t.UnionEnum(['xml', 'pdf'], {
      description: 'The format of the certificate in response.',
      default: undefined,
    }),
    txnId: t.String({
      format: 'uuid',
      example: 'f7f1469c-29b0-4325-9dfc-c567200a70f7',
      description:
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
    }),
  }),
  rvcerResponse400: t.Object({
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
  rvcerResponse401: t.Object({
    error: t.Optional(
      t.UnionEnum(['invalid_authentication', 'invalid_authorization'], { default: undefined }),
    ),
    errorDescription: t.Optional(
      t.UnionEnum(['Authentication failed', 'You are not authorized to use this API'], {
        default: undefined,
      }),
    ),
  }),
  rvcerResponse404: t.Object({
    error: t.Optional(t.UnionEnum(['record_not_found', 'url_not_found'], { default: undefined })),
    errorDescription: t.Optional(
      t.UnionEnum(['No record found', 'Your API url or path is incorrect'], { default: undefined }),
    ),
  }),
  rvcerResponse500: t.Object({
    error: t.Optional(t.Literal('internal_server_error')),
    errorDescription: t.Optional(t.Literal('Internal server error')),
  }),
  rvcerResponse502: t.Object({
    error: t.Optional(t.Literal('bad_gatewy')),
    errorDescription: t.Optional(t.Literal('Publisher service returned an invalid response')),
  }),
  rvcerResponse503: t.Object({
    error: t.Optional(t.Literal('service_unavailable')),
    errorDescription: t.Optional(t.Literal('Publisher service is temporarily unavailable')),
  }),
  rvcerResponse504: t.Object({
    error: t.Optional(t.Literal('gateway_timeout')),
    errorDescription: t.Optional(t.Literal('Publisher service did not respond in time')),
  }),
} as const

export type RvcerModel = { [k in keyof typeof RvcerModel]: UnwrapSchema<(typeof RvcerModel)[k]> }
