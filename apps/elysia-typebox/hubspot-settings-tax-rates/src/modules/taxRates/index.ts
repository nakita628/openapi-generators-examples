import { Elysia, t } from 'elysia'
import {
  CollectionResponsePublicTaxRateGroupForwardPagingSchema,
  ForwardPagingSchema,
  NextPageSchema,
  PublicTaxRateGroupSchema,
} from '../../components/schemas'
import { TaxRatesModel } from './model'

export const taxRates = new Elysia()
  .model({
    CollectionResponsePublicTaxRateGroupForwardPaging:
      CollectionResponsePublicTaxRateGroupForwardPagingSchema,
    ForwardPaging: ForwardPagingSchema,
    NextPage: NextPageSchema,
    PublicTaxRateGroup: PublicTaxRateGroupSchema,
  })
  .get('/tax-rates/2026-09/tax-rates', ({ query }) => { throw new Error('Not implemented') }, {
    query: TaxRatesModel.getTaxRates202609TaxRatesQuery,
    response: { 200: 'CollectionResponsePublicTaxRateGroupForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get all tax rates',
      description:
        'Retrieve a paginated list of all tax rates set up in the account tax rate library',
      operationId: 'get-/tax-rates/2026-09/tax-rates',
      security: [
        { oauth2: ['cpq.quotes.write'] },
        { oauth2: ['crm.objects.quotes.read'] },
        { oauth2: ['tax_rates.read'] },
        { oauth2: ['crm.objects.quotes.write'] },
        { oauth2: ['cpq.quotes.read'] },
      ],
    },
  })
  .get('/tax-rates/2026-09/tax-rates/:taxRateGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TaxRatesModel.getTaxRates202609TaxRatesTaxRateGroupIdParams,
    response: { 200: 'PublicTaxRateGroup', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get a specific tax rate',
      description: 'Retrieve a specific tax rate by its `taxRateGroupId`.',
      operationId: 'get-/tax-rates/2026-09/tax-rates/{taxRateGroupId}',
      security: [
        { oauth2: ['cpq.quotes.write'] },
        { oauth2: ['crm.objects.quotes.read'] },
        { oauth2: ['tax_rates.read'] },
        { oauth2: ['crm.objects.quotes.write'] },
        { oauth2: ['cpq.quotes.read'] },
      ],
    },
  })
