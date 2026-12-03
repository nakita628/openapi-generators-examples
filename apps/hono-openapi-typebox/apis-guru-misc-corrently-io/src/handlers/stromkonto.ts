import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BalanceSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const stromkontoHandler = new Hono()
  .get(
    '/stromkonto/balances',
    describeRoute({
      description:
        'Stromkonto represents a core component of the Corrently Ecosystem. It is a ledger for green energy related transactions and gets heavily used by the public Web-UI on www.stromkonto.net . Beside of some decoration and reformating operations all data is backed by the [Energychain blockchain](https://github.com/energychain/) to provide consensus of balances and transactions. Use this API Endppoint if you prefere not to work with low level Distributed Ledger Technology (Blockchain).\n',
      operationId: 'stromkontoBalances',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(BalanceSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Balances',
      tags: ['Stromkonto (Ledger)'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ account: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stromkonto/choices',
    describeRoute({
      description: 'Signable choices (contract changes) for customer.\n',
      operationId: 'stromkontoChoices',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(BalanceSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Selectable Choices for customer',
      tags: ['Stromkonto (Ledger)'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ account: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(
                      Type.Union([Type.Literal('registered'), Type.Literal('unregistered')], {
                        description:
                          'Registration status of a user. In case unregistered gets returned use the `register` endpoint to (re-)register.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Login (via Mail)',
      tags: ['Stromkonto (Ledger)'],
    }),
    validator('json', toStandardSchemaV1(Type.Object({ email: Type.Optional(Type.String()) }))),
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
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(
            Type.String({ description: 'Stromkonto account address of sender' }),
          ),
          signature: Type.Optional(
            Type.String({
              description:
                'Signature per Stromkonto setting (might be simple email confirmation link)',
            }),
          ),
          to: Type.Optional(Type.String({ description: 'Stromkonto account address of reciever' })),
          value: Type.Optional(
            Type.Integer({
              description: 'Amount to transfer (in Watthours for electricity, or pcs for trees)',
            }),
          ),
          variation: Type.Optional(
            Type.Union([
              Type.Literal('gsb'),
              Type.Literal('erzeugung'),
              Type.Literal('eigenstrom'),
              Type.Literal('co2'),
              Type.Literal('baeume'),
            ]),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(Type.String()),
          first_name: Type.Optional(Type.String()),
          last_name: Type.Optional(Type.String()),
          zipcode: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
