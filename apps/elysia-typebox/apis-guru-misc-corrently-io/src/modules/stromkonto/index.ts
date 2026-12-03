import { Elysia, t } from 'elysia'
import { BalanceSchema, TransactionsSchema } from '../../components/schemas'
import { StromkontoModel } from './model'

export const stromkonto = new Elysia()
  .model({ Balance: BalanceSchema, Transactions: TransactionsSchema })
  .get('/stromkonto/balances', ({ query }) => { throw new Error('Not implemented') }, {
    query: StromkontoModel.stromkontoBalancesQuery,
    response: { 200: StromkontoModel.stromkontoBalancesResponse200 },
    detail: {
      tags: ['Stromkonto (Ledger)'],
      summary: 'Balances',
      description:
        'Stromkonto represents a core component of the Corrently Ecosystem. It is a ledger for green energy related transactions and gets heavily used by the public Web-UI on www.stromkonto.net . Beside of some decoration and reformating operations all data is backed by the [Energychain blockchain](https://github.com/energychain/) to provide consensus of balances and transactions. Use this API Endppoint if you prefere not to work with low level Distributed Ledger Technology (Blockchain).\n',
      operationId: 'stromkontoBalances',
    },
  })
  .get('/stromkonto/choices', ({ query }) => { throw new Error('Not implemented') }, {
    query: StromkontoModel.stromkontoChoicesQuery,
    response: { 200: StromkontoModel.stromkontoChoicesResponse200 },
    detail: {
      tags: ['Stromkonto (Ledger)'],
      summary: 'Selectable Choices for customer',
      description: 'Signable choices (contract changes) for customer.\n',
      operationId: 'stromkontoChoices',
    },
  })
  .post('/stromkonto/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: StromkontoModel.stromkontoLoginBody,
    response: { 200: StromkontoModel.stromkontoLoginResponse200 },
    detail: {
      tags: ['Stromkonto (Ledger)'],
      summary: 'Login (via Mail)',
      description:
        'Sends a mail to a given email address to login this user. This function makes life a bit easier in order to not having to deal with private key protection on the user side as a shared key is used to sign transactions onbehalf of a particular account.  However viewing consensus information (balances) are public and *might move* from account to account without prior notification. Best practice for third party uses is to always start a session with the login RESP call and only create a user in case the response indicates an `unregistered` status.\n',
      operationId: 'stromkontoLogin',
    },
  })
  .post('/stromkonto/prepareTransaction', ({ body }) => { throw new Error('Not implemented') }, {
    body: StromkontoModel.prepareTransactionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Stromkonto (Ledger)'],
      summary: 'Prepare Transaction',
      description:
        'Prepares and inques a transaction (transfer) between two accounts (Stromkonten). This might be used to send any balanced entity. Using this endpoint will only prepare the transaction and enques it for signing and countersigning. This is done from within the user UI using validation process. Note: This API method does not validate any transations. In other words authentication, authorization, validation and actual transfer of value is done using a smart contract during processing in the energy blockchain.\n',
      operationId: 'prepareTransaction',
    },
  })
  .post('/stromkonto/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: StromkontoModel.stromkontoRegisterBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Stromkonto (Ledger)'],
      summary: 'Register (new Stromkonto)',
      description:
        'Calling this method with an unregistered (new) email will create a new account (Stromkonto) with all balances having a value of `0` and no transaction history. In addition some basic properties like region and zipcode are set to allow further operation of account.\n',
      operationId: 'stromkontoRegister',
    },
  })
