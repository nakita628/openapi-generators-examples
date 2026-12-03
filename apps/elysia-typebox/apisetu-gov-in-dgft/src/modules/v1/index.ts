import { Elysia } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia().get('/v1/iec/:iec', ({ params }) => { throw new Error('Not implemented') }, {
  params: V1Model.ImporterExporterCodeVerificationAPIParams,
  response: {
    200: V1Model.ImporterExporterCodeVerificationAPIResponse200,
    400: V1Model.ImporterExporterCodeVerificationAPIResponse400,
    401: V1Model.ImporterExporterCodeVerificationAPIResponse401,
    404: V1Model.ImporterExporterCodeVerificationAPIResponse404,
    500: V1Model.ImporterExporterCodeVerificationAPIResponse500,
    502: V1Model.ImporterExporterCodeVerificationAPIResponse502,
    503: V1Model.ImporterExporterCodeVerificationAPIResponse503,
    504: V1Model.ImporterExporterCodeVerificationAPIResponse504,
  },
  detail: {
    tags: ['APIs'],
    summary: 'Importer-Exporter Code (IEC) Verification API.',
    description: 'Description of Importer-Exporter Code (IEC) Verification API.',
    operationId: 'Importer-Exporter Code Verification API',
    security: [{ api_key: [] }, { clientId: [] }],
  },
})
