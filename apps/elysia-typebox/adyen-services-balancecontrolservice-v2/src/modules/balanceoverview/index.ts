import { Elysia } from 'elysia'
import {
  AmountSchema,
  CompanyBalancesSchema,
  DefaultErrorResponseEntitySchema,
  InvalidFieldSchema,
  MerchantBalanceSchema,
} from '../../components/schemas'
import { BalanceoverviewModel } from './model'

export const balanceoverview = new Elysia()
  .model({
    Amount: AmountSchema,
    CompanyBalances: CompanyBalancesSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    InvalidField: InvalidFieldSchema,
    MerchantBalance: MerchantBalanceSchema,
  })
  .get('/balanceOverview/companies/:companyAccountCode/balances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BalanceoverviewModel.getBalanceOverviewCompaniesCompanyAccountCodeBalancesParams,
    query: BalanceoverviewModel.getBalanceOverviewCompaniesCompanyAccountCodeBalancesQuery,
    response: {
      200: 'CompanyBalances',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Balances overview'],
      summary: 'View the available balances for all merchant accounts under your company.',
      description:
        'Returns an array with details about the balances available for all merchant accounts under your company account. For each merchant account, the response returns the following:\n\n\n* **Available funds**: The funds in the merchant account that have been settled and are available for use.\n\n\n* **Pending balance**: The funds in the merchant account that have not been settled yet.\n\n\n* **Next payout amount**: The amount that will be settled to your bank account with the next payout.\n\n\n* **Reserve**: The available amount to cover refunds, payouts, chargebacks, and other operational expenses that cannot be covered by your in-process funds.\n\n\n* **Deposit**: The amount withheld by Adyen to cover potential losses and liabilities due to payment processing.\n',
      operationId: 'get-balanceOverview-companies-companyAccountCode-balances',
    },
  })
  .get('/balanceOverview/merchants/:merchantAccountCode/balances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BalanceoverviewModel.getBalanceOverviewMerchantsMerchantAccountCodeBalancesParams,
    query: BalanceoverviewModel.getBalanceOverviewMerchantsMerchantAccountCodeBalancesQuery,
    response: {
      200: 'MerchantBalance',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Balances overview'],
      summary: 'View all balances available for your merchant account.',
      description:
        'Returns an overview of the different balances available for the merchant account. This includes details about the following:\n\n\n* **Available funds**: The funds in the merchant account that have been settled and are available for use.\n\n\n* **Pending balance**: The funds in the merchant account that have not been settled yet.\n\n\n* **Next payout amount**: The amount that will be settled to your bank account with the next payout.\n\n\n* **Reserve**: The available amount to cover refunds, payouts, chargebacks, and other operational expenses that cannot be covered by your in-process funds.\n\n\n* **Deposit**: The amount withheld by Adyen to cover potential losses and liabilities due to payment processing.\n',
      operationId: 'get-balanceOverview-merchants-merchantAccountCode-balances',
    },
  })
