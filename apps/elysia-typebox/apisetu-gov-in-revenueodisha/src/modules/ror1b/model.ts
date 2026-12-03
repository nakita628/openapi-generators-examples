import { t, type UnwrapSchema } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'

export const Ror1bModel = {
  ror1bBody: t.Object({
    certificateParameters: t.Optional(
      t.Object({
        khatano: t.String({ example: 'xxx1', description: 'Khata No.' }),
        level1: t.String({ example: 'None', description: 'District' }),
        level2: t.String({ example: 'None', description: 'Tahasil' }),
        level3: t.String({ example: 'None', description: 'Village' }),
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
  ror1bResponse400: t.Object({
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
  ror1bResponse401: t.Object({
    error: t.Optional(
      t.UnionEnum(['invalid_authentication', 'invalid_authorization'], { default: undefined }),
    ),
    errorDescription: t.Optional(
      t.UnionEnum(['Authentication failed', 'You are not authorized to use this API'], {
        default: undefined,
      }),
    ),
  }),
  ror1bResponse404: t.Object({
    error: t.Optional(t.UnionEnum(['record_not_found', 'url_not_found'], { default: undefined })),
    errorDescription: t.Optional(
      t.UnionEnum(['No record found', 'Your API url or path is incorrect'], { default: undefined }),
    ),
  }),
  ror1bResponse500: t.Object({
    error: t.Optional(t.Literal('internal_server_error')),
    errorDescription: t.Optional(t.Literal('Internal server error')),
  }),
  ror1bResponse502: t.Object({
    error: t.Optional(t.Literal('bad_gatewy')),
    errorDescription: t.Optional(t.Literal('Publisher service returned an invalid response')),
  }),
  ror1bResponse503: t.Object({
    error: t.Optional(t.Literal('service_unavailable')),
    errorDescription: t.Optional(t.Literal('Publisher service is temporarily unavailable')),
  }),
  ror1bResponse504: t.Object({
    error: t.Optional(t.Literal('gateway_timeout')),
    errorDescription: t.Optional(t.Literal('Publisher service did not respond in time')),
  }),
} as const

export type Ror1bModel = { [k in keyof typeof Ror1bModel]: UnwrapSchema<(typeof Ror1bModel)[k]> }
