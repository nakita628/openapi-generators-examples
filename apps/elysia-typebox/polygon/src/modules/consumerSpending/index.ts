import { Elysia } from 'elysia'
import { ConsumerSpendingModel } from './model'

export const consumerSpending = new Elysia()
  .get('/consumer-spending/eu/v1/merchant-aggregates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConsumerSpendingModel.getConsumerSpendingEuV1MerchantAggregatesQuery,
    response: {
      200: ConsumerSpendingModel.getConsumerSpendingEuV1MerchantAggregatesResponse200,
      400: ConsumerSpendingModel.getConsumerSpendingEuV1MerchantAggregatesResponse400,
    },
    detail: {
      tags: ['fable'],
      description:
        'Aggregated consumer transactions from European credit card panels, structured for flexible analysis and faster access to insights. Each row represents daily credit card, debit card, or open banking transactions (7-day lag from transaction date) at a tagged merchant or payment processor, split across Currency, Country, Online/Offline, and Credit/Debit dimensions. Includes ticker (Bloomberg standard) and industry mapping for ~250 US public companies across 6 European countries (UK, DE, FR, IT, ES, AT). Open banking data achieves >85% fill rate at 7 days. User counts provided across 8 and 28-day windows enable custom normalization. NOTE: Individual accounts have a 30-day minimum lag from transaction_date for licensing compliance. Data returned reflects the latest available values, including any corrections from the data provider.',
      operationId: 'get_consumer-spending_eu_v1_merchant-aggregates',
    },
  })
  .get('/consumer-spending/eu/v1/merchant-hierarchy', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConsumerSpendingModel.getConsumerSpendingEuV1MerchantHierarchyQuery,
    response: {
      200: ConsumerSpendingModel.getConsumerSpendingEuV1MerchantHierarchyResponse200,
      400: ConsumerSpendingModel.getConsumerSpendingEuV1MerchantHierarchyResponse400,
    },
    detail: {
      tags: ['fable'],
      description:
        "Reference data mapping merchants to parent companies, tickers, sectors, and industries across Fable's European consumer transaction panel. Each row represents a single merchant with its corporate hierarchy and classification metadata. Weekly snapshots contain ~3,500 merchants covering ~250 US public companies. Use lookup_name to join with the name field from the merchant-aggregates endpoint, filtering by active_from and active_to to match a specific transaction_date (e.g., active_from.lte=2025-06-15&active_to.gte=2025-06-15).",
      operationId: 'get_consumer-spending_eu_v1_merchant-hierarchy',
    },
  })
