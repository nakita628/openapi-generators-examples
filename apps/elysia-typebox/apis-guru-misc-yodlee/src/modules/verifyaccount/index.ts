import { Elysia, t } from 'elysia'
import {
  AccountAddressSchema,
  ContactSchema,
  CoordinatesSchema,
  DescriptionSchema,
  MerchantSchema,
  MoneySchema,
  TransactionSchema,
  VerifyAccountRequestSchema,
  VerifyTransactionCriteriaSchema,
} from '../../components/schemas'
import { VerifyaccountModel } from './model'

export const verifyaccount = new Elysia()
  .model({
    AccountAddress: AccountAddressSchema,
    Contact: ContactSchema,
    Coordinates: CoordinatesSchema,
    Description: DescriptionSchema,
    Merchant: MerchantSchema,
    Money: MoneySchema,
    Transaction: TransactionSchema,
    VerifyAccountRequest: VerifyAccountRequestSchema,
    VerifyTransactionCriteria: VerifyTransactionCriteriaSchema,
  })
  .post('/verifyAccount/:providerAccountId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VerifyaccountModel.initiateAccountVerificationParams,
    body: 'VerifyAccountRequest',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Verify Account'],
      summary: 'Verify Accounts Using Transactions',
      description:
        "The verify account service is used to verify the account's ownership by  matching the transaction details with the accounts aggregated for the user.<br><ul><li>If a match is identified, the service returns details of all the accounts along with the matched transaction's details.<li>If no transaction match is found, an empty response will be returned.<li>A maximum of 5 transactionCriteria can be passed in a request.<li>The baseType, date, and amount parameters should mandatorily be passed.<li>The optional dateVariance parameter cannot be more than 7 days. For example, +7, -4, or +/-2.<li>Pass the container or accountId parameters for better performance.<li>This service supports the localization feature and accepts locale as a header parameter.</li></ul>",
      operationId: 'initiateAccountVerification',
    },
  })
