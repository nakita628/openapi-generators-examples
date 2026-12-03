import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  ImporterExporterCodeVerificationAPIParams: t.Object({ iec: t.String() }),
  ImporterExporterCodeVerificationAPIResponse200: t.Object({
    addressLine1: t.String({ minLength: 1, example: 'Noida' }),
    addressLine2: t.String({ example: '' }),
    branch: t.Array(
      t.Object({
        badd1: t.String({ minLength: 1, example: 'Bokaro' }),
        badd2: t.String({ example: '' }),
        branchCode: t.String({ minLength: 1, example: 1 }),
        city: t.String({ minLength: 1, example: 'Bokaro' }),
        pin: t.String({ minLength: 1, example: 827012 }),
        state: t.String({ minLength: 1, example: 'JHARKHAND' }),
      }),
      { minItems: 1, uniqueItems: true },
    ),
    city: t.String({ minLength: 1, example: 'Bokaro' }),
    dataAsOn: t.Date(),
    directors: t.Array(t.Object({ name: t.String({ minLength: 1, example: "Mukund's IEC" }) }), {
      minItems: 1,
      uniqueItems: true,
    }),
    entityName: t.String({ minLength: 1, example: "Mukund's IEC" }),
    exporterType: t.String({ minLength: 1, example: 1 }),
    iec: t.String({ minLength: 1, example: 'CGRPK3746C' }),
    iecIssueDate: t.String({ minLength: 1, example: 8062020 }),
    iecModificationDate: t.String({ example: '' }),
    iecStatus: t.String({ minLength: 0, example: 0 }),
    natureOfConcern: t.String({ minLength: 1, example: 1 }),
    pan: t.String({ minLength: 1, example: 'CGRPK3746CFT001' }),
    pin: t.String({ minLength: 1, example: 827012 }),
    state: t.String({ minLength: 1, example: 'JHARKHAND' }),
  }),
  ImporterExporterCodeVerificationAPIResponse400: t.Object({
    error: t.Optional(
      t.UnionEnum(['invalid parameter', 'missing parameter'], { default: undefined }),
    ),
    errorDescription: t.Optional(
      t.UnionEnum(['Bad request', 'Please provide all mandatory parameters.'], {
        default: undefined,
      }),
    ),
  }),
  ImporterExporterCodeVerificationAPIResponse401: t.Object({
    error: t.Optional(
      t.UnionEnum(['invalid_authentication', 'invalid_authorization'], { default: undefined }),
    ),
    errorDescription: t.Optional(
      t.UnionEnum(['Authentication failed', 'You are not authorized to use this API'], {
        default: undefined,
      }),
    ),
  }),
  ImporterExporterCodeVerificationAPIResponse404: t.Object({
    error: t.Optional(t.UnionEnum(['record_not_found', 'Url not found'], { default: undefined })),
    errorDescription: t.Optional(
      t.UnionEnum(['No record found', 'Your API url or path is incorrect.'], {
        default: undefined,
      }),
    ),
  }),
  ImporterExporterCodeVerificationAPIResponse500: t.Object({
    error: t.Optional(t.Literal('internal_server_error')),
    errorDescription: t.Optional(t.Literal('Internal server error')),
  }),
  ImporterExporterCodeVerificationAPIResponse502: t.Object({
    error: t.Optional(t.Literal('bad gateway')),
    errorDescription: t.Optional(t.Literal('Publisher service returned an invalid response.')),
  }),
  ImporterExporterCodeVerificationAPIResponse503: t.Object({
    error: t.Optional(t.Literal('service_unavailable')),
    errorDescription: t.Optional(t.Literal('Publisher service is temporarily unavailable')),
  }),
  ImporterExporterCodeVerificationAPIResponse504: t.Object({
    error: t.Optional(t.Literal('gateway_timeout')),
    errorDescription: t.Optional(t.Literal('Publisher service did not respond in time')),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
