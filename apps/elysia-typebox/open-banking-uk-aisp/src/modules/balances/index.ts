import { Elysia, t } from 'elysia'
import {
  AccountIdSchema,
  ActiveOrHistoricCurrencyCode1Schema,
  ISODateTimeSchema,
  LinksSchema,
  MetaSchema,
  OBActiveCurrencyAndAmountSimpleTypeSchema,
  OBBalanceType1CodeSchema,
  OBCreditDebitCode2Schema,
  OBError1Schema,
  OBErrorResponse1Schema,
  OBExternalStatusReason1CodeSchema,
  OBReadBalance1Schema,
} from '../../components/schemas'
import { BalancesModel } from './model'

export const balances = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    ActiveOrHistoricCurrencyCode1: ActiveOrHistoricCurrencyCode1Schema,
    ISODateTime: ISODateTimeSchema,
    Links: LinksSchema,
    Meta: MetaSchema,
    OBActiveCurrencyAndAmountSimpleType: OBActiveCurrencyAndAmountSimpleTypeSchema,
    OBBalanceType1Code: OBBalanceType1CodeSchema,
    OBCreditDebitCode2: OBCreditDebitCode2Schema,
    OBError1: OBError1Schema,
    OBErrorResponse1: OBErrorResponse1Schema,
    OBExternalStatusReason1Code: OBExternalStatusReason1CodeSchema,
    OBReadBalance1: OBReadBalance1Schema,
  })
  .get('/balances', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: BalancesModel.GetBalancesHeaders,
    response: {
      200: 'OBReadBalance1',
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
      tags: ['Balances'],
      summary: 'Get Balances',
      description:
        'Enables an AISP to retrieve balance information for account(s) that the PSU has consented to.',
      operationId: 'GetBalances',
      security: [{ PSUOAuth2Security: ['accounts'] }],
    },
  })
