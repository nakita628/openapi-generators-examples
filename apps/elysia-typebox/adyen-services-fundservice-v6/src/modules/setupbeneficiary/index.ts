import { Elysia } from 'elysia'
import {
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  ServiceErrorSchema,
  SetupBeneficiaryRequestSchema,
  SetupBeneficiaryResponseSchema,
} from '../../components/schemas'
import { SetupbeneficiaryModel } from './model'

export const setupbeneficiary = new Elysia()
  .model({
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    ServiceError: ServiceErrorSchema,
    SetupBeneficiaryRequest: SetupBeneficiaryRequestSchema,
    SetupBeneficiaryResponse: SetupBeneficiaryResponseSchema,
  })
  .post('/setupBeneficiary', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetupBeneficiaryRequest',
    response: {
      200: 'SetupBeneficiaryResponse',
      202: 'SetupBeneficiaryResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: "Designate a beneficiary account and transfer the benefactor's current balance",
      description:
        'Defines a benefactor and a beneficiary relationship between two accounts. At the time of benefactor/beneficiary setup, the funds in the benefactor account are transferred to the beneficiary account, and any further payments to the benefactor account are automatically sent to the beneficiary account. A series of benefactor/beneficiaries may not exceed four beneficiaries and may not have a cycle in it.',
      operationId: 'post-setupBeneficiary',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
