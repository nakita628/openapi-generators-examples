import { t, type UnwrapSchema } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'

export const SscerModel = {
  sscerBody: t.Object({
    certificateParameters: t.Optional(
      t.Object({
        FullName: t.String({ example: 'Sunil Kumar', description: 'Full name' }),
        exsession: t.String({ example: 'MAR or OCT', description: 'Exam Session' }),
        rollnumber: t.String({ example: 'C183286', description: 'Seat No' }),
        totalmarks: t.String({ example: '517', description: 'Total Marks' }),
        year: t.String({ example: '2015', description: 'Year' }),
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
  sscerResponse400: t.Object({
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
  sscerResponse401: t.Object({
    error: t.Optional(
      t.UnionEnum(['invalid_authentication', 'invalid_authorization'], { default: undefined }),
    ),
    errorDescription: t.Optional(
      t.UnionEnum(['Authentication failed', 'You are not authorized to use this API'], {
        default: undefined,
      }),
    ),
  }),
  sscerResponse404: t.Object({
    error: t.Optional(t.UnionEnum(['record_not_found', 'url_not_found'], { default: undefined })),
    errorDescription: t.Optional(
      t.UnionEnum(['No record found', 'Your API url or path is incorrect'], { default: undefined }),
    ),
  }),
  sscerResponse500: t.Object({
    error: t.Optional(t.Literal('internal_server_error')),
    errorDescription: t.Optional(t.Literal('Internal server error')),
  }),
  sscerResponse502: t.Object({
    error: t.Optional(t.Literal('bad_gatewy')),
    errorDescription: t.Optional(t.Literal('Publisher service returned an invalid response')),
  }),
  sscerResponse503: t.Object({
    error: t.Optional(t.Literal('service_unavailable')),
    errorDescription: t.Optional(t.Literal('Publisher service is temporarily unavailable')),
  }),
  sscerResponse504: t.Object({
    error: t.Optional(t.Literal('gateway_timeout')),
    errorDescription: t.Optional(t.Literal('Publisher service did not respond in time')),
  }),
} as const

export type SscerModel = { [k in keyof typeof SscerModel]: UnwrapSchema<(typeof SscerModel)[k]> }
