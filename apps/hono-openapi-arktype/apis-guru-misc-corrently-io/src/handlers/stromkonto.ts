import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BalanceSchema } from '../components'

export const stromkontoHandler = new Hono()
  .get(
    '/stromkonto/balances',
    describeRoute({
      description:
        'Stromkonto represents a core component of the Corrently Ecosystem. It is a ledger for green energy related transactions and gets heavily used by the public Web-UI on www.stromkonto.net . Beside of some decoration and reformating operations all data is backed by the [Energychain blockchain](https://github.com/energychain/) to provide consensus of balances and transactions. Use this API Endppoint if you prefere not to work with low level Distributed Ledger Technology (Blockchain).\n',
      operationId: 'stromkontoBalances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(BalanceSchema).array()) } },
          description: 'Success',
        },
      },
      summary: 'Balances',
      tags: ['Stromkonto (Ledger)'],
    }),
    validator('query', type({ 'account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stromkonto/choices',
    describeRoute({
      description: 'Signable choices (contract changes) for customer.\n',
      operationId: 'stromkontoChoices',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(BalanceSchema).array()) } },
          description: 'Success',
        },
      },
      summary: 'Selectable Choices for customer',
      tags: ['Stromkonto (Ledger)'],
    }),
    validator('query', type({ 'account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/login',
    describeRoute({
      description:
        'Sends a mail to a given email address to login this user. This function makes life a bit easier in order to not having to deal with private key protection on the user side as a shared key is used to sign transactions onbehalf of a particular account.  However viewing consensus information (balances) are public and *might move* from account to account without prior notification. Best practice for third party uses is to always start a session with the login RESP call and only create a user in case the response indicates an `unregistered` status.\n',
      operationId: 'stromkontoLogin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'status?': type("'registered' | 'unregistered'").describe(
                    'Registration status of a user. In case unregistered gets returned use the `register` endpoint to (re-)register.',
                  ),
                }),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Login (via Mail)',
      tags: ['Stromkonto (Ledger)'],
    }),
    validator('json', type({ 'email?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/prepareTransaction',
    describeRoute({
      description:
        'Prepares and inques a transaction (transfer) between two accounts (Stromkonten). This might be used to send any balanced entity. Using this endpoint will only prepare the transaction and enques it for signing and countersigning. This is done from within the user UI using validation process. Note: This API method does not validate any transations. In other words authentication, authorization, validation and actual transfer of value is done using a smart contract during processing in the energy blockchain.\n',
      operationId: 'prepareTransaction',
      responses: { '200': { description: 'Success' } },
      summary: 'Prepare Transaction',
      tags: ['Stromkonto (Ledger)'],
    }),
    validator(
      'json',
      type({
        'account?': type('string').describe('Stromkonto account address of sender'),
        'signature?': type('string').describe(
          'Signature per Stromkonto setting (might be simple email confirmation link)',
        ),
        'to?': type('string').describe('Stromkonto account address of reciever'),
        'value?': type('number.integer').describe(
          'Amount to transfer (in Watthours for electricity, or pcs for trees)',
        ),
        'variation?': "'gsb' | 'erzeugung' | 'eigenstrom' | 'co2' | 'baeume'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/register',
    describeRoute({
      description:
        'Calling this method with an unregistered (new) email will create a new account (Stromkonto) with all balances having a value of `0` and no transaction history. In addition some basic properties like region and zipcode are set to allow further operation of account.\n',
      operationId: 'stromkontoRegister',
      responses: { '200': { description: 'Success' } },
      summary: 'Register (new Stromkonto)',
      tags: ['Stromkonto (Ledger)'],
    }),
    validator(
      'json',
      type({
        'email?': 'string',
        'first_name?': 'string',
        'last_name?': 'string',
        'zipcode?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
