import { Elysia, t } from 'elysia'
import { DerivedModel } from './model'

export const derived = new Elysia()
  .get('/derived/holdingSummary', ({ query }) => { throw new Error('Not implemented') }, {
    query: DerivedModel.getHoldingSummaryQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Derived'],
      summary: 'Get Holding Summary',
      description:
        'The get holding summary service is used to get the summary of asset classifications for the user.<br>By default, accounts with status as ACTIVE and TO BE CLOSED will be considered.<br>If the include parameter value is passed as details then a summary with holdings and account information is returned.<br>',
      operationId: 'getHoldingSummary',
    },
  })
  .get('/derived/networth', ({ query }) => { throw new Error('Not implemented') }, {
    query: DerivedModel.getNetworthQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Derived'],
      summary: 'Get Networth Summary',
      description:
        'The get networth service is used to get the networth for the user.<br>If the include parameter value is passed as details then networth with historical balances is returned. <br>',
      operationId: 'getNetworth',
    },
  })
  .get('/derived/transactionSummary', ({ query }) => { throw new Error('Not implemented') }, {
    query: DerivedModel.getTransactionSummaryQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Derived'],
      summary: 'Get Transaction Summary',
      description:
        "The transaction summary service provides the summary values of transactions for the given date range by category type, high-level categories, or system-defined categories.<br><br>Yodlee has the transaction data stored for a day, month, year and week per category as per the availability of user's data. If the include parameter value is passed as details, then summary details will be returned depending on the interval passed-monthly is the default.<br><br><b>Notes:</b><ol> <li> Details can be requested for only one system-defined category<li>Passing categoryType is mandatory except when the groupBy value is CATEGORY_TYPE<li>Dates will not be respected for monthly, yearly, and weekly details<li>When monthly details are requested, only the fromDate and toDate month will be respected<li>When yearly details are requested, only the fromDate and toDate year will be respected<li>For weekly data points, details will be provided for every Sunday date available within the fromDate and toDate<li>This service supports the localization feature and accepts locale as a header parameter</li></ol>",
      operationId: 'getTransactionSummary',
    },
  })
