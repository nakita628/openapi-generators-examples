import { Elysia, t } from 'elysia'
import {
  AccountIdSchema,
  ActiveOrHistoricCurrencyCode1Schema,
  DirectDebitIdSchema,
  ISODateTimeSchema,
  LinksSchema,
  MandateIdentificationSchema,
  MetaSchema,
  Name2Schema,
  OBActiveCurrencyAndAmountSimpleTypeSchema,
  OBActiveOrHistoricCurrencyAndAmount0Schema,
  OBError1Schema,
  OBErrorResponse1Schema,
  OBExternalDirectDebitStatus1CodeSchema,
  OBReadDirectDebit2Schema,
  PreviousPaymentDateTimeSchema,
} from '../../components/schemas'
import { DirectDebitsModel } from './model'

export const directDebits = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    ActiveOrHistoricCurrencyCode1: ActiveOrHistoricCurrencyCode1Schema,
    DirectDebitId: DirectDebitIdSchema,
    ISODateTime: ISODateTimeSchema,
    Links: LinksSchema,
    MandateIdentification: MandateIdentificationSchema,
    Meta: MetaSchema,
    Name2: Name2Schema,
    OBActiveCurrencyAndAmountSimpleType: OBActiveCurrencyAndAmountSimpleTypeSchema,
    OBActiveOrHistoricCurrencyAndAmount0: OBActiveOrHistoricCurrencyAndAmount0Schema,
    OBError1: OBError1Schema,
    OBErrorResponse1: OBErrorResponse1Schema,
    OBExternalDirectDebitStatus1Code: OBExternalDirectDebitStatus1CodeSchema,
    OBReadDirectDebit2: OBReadDirectDebit2Schema,
    PreviousPaymentDateTime: PreviousPaymentDateTimeSchema,
  })
  .get('/direct-debits', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: DirectDebitsModel.GetDirectDebitsHeaders,
    response: {
      200: 'OBReadDirectDebit2',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      429: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['Direct Debits'],
      summary: 'Get Direct Debits',
      operationId: 'GetDirectDebits',
      security: [{ PSUOAuth2Security: ['accounts'] }],
    },
  })
