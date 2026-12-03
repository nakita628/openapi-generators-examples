import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, ExchangeReasonsSchema } from '../components'

export const exchangeReasonsHandler = new Hono().get(
  '/exchange-reasons',
  describeRoute({
    summary: 'Get exchange reasons',
    description:
      'Depending on the country and the amount of funds to be exchanged, you might be required to provide an exchange reason. \nWith this endpoint, you can retrieve all exchange reasons available to your business account.\n\nAfter you retrieve the results, use the appropriate reason code in the `exchange_reason_code` field when [exchanging money](https://developer.revolut.com/docs/api/business#exchange-money) or [making a payment](https://developer.revolut.com/docs/api/business#create-payment) that involves foreign currency exchange.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Foreign exchange** | Exchange reasons | Read | `exchange-reasons:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    operationId: 'getExchangeReasons',
    security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    tags: ['Foreign exchange', 'Transfers'],
    responses: {
      '200': {
        description: 'List of exchange reasons',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ExchangeReasonsSchema)),
            example: [
              { code: 'business_expense_and_claims', name: 'Business expense and claims' },
              { code: 'fees_and_charges', name: 'Fees and charges' },
              {
                code: 'fund_transfer_and_intracompany_payment',
                name: 'Fund transfer and intracompany payment',
              },
              { code: 'gifts_and_donations', name: 'Gifts and donations' },
              { code: 'government_services_and_tax', name: 'Government services and tax' },
              { code: 'insurance', name: 'Insurance' },
              { code: 'inventory', name: 'Inventory' },
              {
                code: 'investment_dividend_and_interest',
                name: 'Investment, dividend and interest',
              },
              { code: 'loan_and_loan_repayment', name: 'Loan and loan repayment' },
              { code: 'marketing', name: 'Marketing' },
              { code: 'payment_for_goods_and_services', name: 'Payment for goods and services' },
              { code: 'payroll', name: 'Payroll' },
              { code: 'refund', name: 'Refund' },
              { code: 'rental_and_property', name: 'Rental and property' },
              { code: 'sales', name: 'Sales' },
              { code: 'service_provider_and_software', name: 'Service provider and software' },
              { code: 'travel_and_transportation', name: 'Travel and transportation' },
              { code: 'utilities', name: 'Utilities' },
            ],
          },
        },
      },
      default: {
        description: 'Unexpected error',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.annotate({
          jsonSchemaExamples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
        'revolut-api-timestamp': Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
        ),
        'revolut-api-signature': Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
