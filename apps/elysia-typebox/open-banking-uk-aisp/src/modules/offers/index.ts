import { Elysia, t } from 'elysia'
import {
  AccountIdSchema,
  ActiveOrHistoricCurrencyCode1Schema,
  ISODateTimeSchema,
  LinksSchema,
  MetaSchema,
  OBActiveCurrencyAndAmountSimpleTypeSchema,
  OBError1Schema,
  OBErrorResponse1Schema,
  OBExternalStatusReason1CodeSchema,
  OBReadOffer1Schema,
} from '../../components/schemas'
import { OffersModel } from './model'

export const offers = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    ActiveOrHistoricCurrencyCode1: ActiveOrHistoricCurrencyCode1Schema,
    ISODateTime: ISODateTimeSchema,
    Links: LinksSchema,
    Meta: MetaSchema,
    OBActiveCurrencyAndAmountSimpleType: OBActiveCurrencyAndAmountSimpleTypeSchema,
    OBError1: OBError1Schema,
    OBErrorResponse1: OBErrorResponse1Schema,
    OBExternalStatusReason1Code: OBExternalStatusReason1CodeSchema,
    OBReadOffer1: OBReadOffer1Schema,
  })
  .get('/offers', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OffersModel.GetOffersHeaders,
    response: {
      200: 'OBReadOffer1',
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
      tags: ['Offers'],
      summary: 'Get Offers',
      description:
        'Enables an AISP to retrieve any offer information for account(s) that the PSU has consented to.',
      operationId: 'GetOffers',
      security: [{ PSUOAuth2Security: ['accounts'] }],
    },
  })
