import { Elysia, t } from 'elysia'
import {
  AULocalAccountIdentificationSchema,
  AdditionalBankIdentificationSchema,
  BRLocalAccountIdentificationSchema,
  BankAccountIdentificationValidationRequestSchema,
  CALocalAccountIdentificationSchema,
  CZLocalAccountIdentificationSchema,
  DKLocalAccountIdentificationSchema,
  HKLocalAccountIdentificationSchema,
  HULocalAccountIdentificationSchema,
  IbanAccountIdentificationSchema,
  InvalidFieldSchema,
  JSONObjectSchema,
  NOLocalAccountIdentificationSchema,
  NZLocalAccountIdentificationSchema,
  NumberAndBicAccountIdentificationSchema,
  PLLocalAccountIdentificationSchema,
  RestServiceErrorSchema,
  SELocalAccountIdentificationSchema,
  SGLocalAccountIdentificationSchema,
  UKLocalAccountIdentificationSchema,
  USLocalAccountIdentificationSchema,
} from '../../components/schemas'
import { ValidatebankaccountidentificationModel } from './model'

export const validatebankaccountidentification = new Elysia()
  .model({
    AULocalAccountIdentification: AULocalAccountIdentificationSchema,
    AdditionalBankIdentification: AdditionalBankIdentificationSchema,
    BRLocalAccountIdentification: BRLocalAccountIdentificationSchema,
    BankAccountIdentificationValidationRequest: BankAccountIdentificationValidationRequestSchema,
    CALocalAccountIdentification: CALocalAccountIdentificationSchema,
    CZLocalAccountIdentification: CZLocalAccountIdentificationSchema,
    DKLocalAccountIdentification: DKLocalAccountIdentificationSchema,
    HKLocalAccountIdentification: HKLocalAccountIdentificationSchema,
    HULocalAccountIdentification: HULocalAccountIdentificationSchema,
    IbanAccountIdentification: IbanAccountIdentificationSchema,
    InvalidField: InvalidFieldSchema,
    JSONObject: JSONObjectSchema,
    NOLocalAccountIdentification: NOLocalAccountIdentificationSchema,
    NZLocalAccountIdentification: NZLocalAccountIdentificationSchema,
    NumberAndBicAccountIdentification: NumberAndBicAccountIdentificationSchema,
    PLLocalAccountIdentification: PLLocalAccountIdentificationSchema,
    RestServiceError: RestServiceErrorSchema,
    SELocalAccountIdentification: SELocalAccountIdentificationSchema,
    SGLocalAccountIdentification: SGLocalAccountIdentificationSchema,
    UKLocalAccountIdentification: UKLocalAccountIdentificationSchema,
    USLocalAccountIdentification: USLocalAccountIdentificationSchema,
  })
  .post('/validateBankAccountIdentification', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BankAccountIdentificationValidationRequest',
    response: {
      200: t.Void(),
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Bank account validation'],
      summary: 'Validate a bank account',
      description:
        'Validates bank account identification details. You can use this endpoint to validate bank account details before you [make a transfer](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers) or [create a transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments).',
      operationId: 'post-validateBankAccountIdentification',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
