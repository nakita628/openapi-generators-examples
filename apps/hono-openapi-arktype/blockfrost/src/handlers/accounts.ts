import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccountContentSchema,
  AccountRewardContentSchema,
  AccountHistoryContentSchema,
  AccountDelegationContentSchema,
  AccountRegistrationContentSchema,
  AccountWithdrawalContentSchema,
  AccountMirContentSchema,
  AccountAddressesContentSchema,
  AccountAddressesAssetsSchema,
  AccountAddressesTotalSchema,
  AccountUtxoContentSchema,
  AccountTransactionsContentSchema,
  _400Response,
  _403Response,
  _404Response,
  _418Response,
  _429Response,
  _500Response,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:stake_address',
    describeRoute({
      tags: ['Cardano » Accounts'],
      summary: 'Specific account address',
      description: 'Obtain information about a specific stake account.\n',
      responses: {
        '200': {
          description: 'Return the account content.',
          content: { 'application/json': { schema: resolver(AccountContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ stake_address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:stake_address/rewards',
    describeRoute({
      tags: ['Cardano » Accounts'],
      summary: 'Account reward history',
      description: 'Obtain information about the reward history of a specific account.\n',
      responses: {
        '200': {
          description: 'Return the account content.',
          content: { 'application/json': { schema: resolver(AccountRewardContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ stake_address: 'string' })),
    validator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 21474836'),
        'order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:stake_address/history',
    describeRoute({
      tags: ['Cardano » Accounts'],
      summary: 'Account history',
      description: 'Obtain information about the history of a specific account.\n',
      responses: {
        '200': {
          description: 'Return the account content.',
          content: { 'application/json': { schema: resolver(AccountHistoryContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ stake_address: 'string' })),
    validator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 21474836'),
        'order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:stake_address/delegations',
    describeRoute({
      tags: ['Cardano » Accounts'],
      summary: 'Account delegation history',
      description: 'Obtain information about the delegation of a specific account.',
      responses: {
        '200': {
          description: 'Return the account delegations content',
          content: { 'application/json': { schema: resolver(AccountDelegationContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ stake_address: 'string' })),
    validator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 21474836'),
        'order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:stake_address/registrations',
    describeRoute({
      tags: ['Cardano » Accounts'],
      summary: 'Account registration history',
      description:
        'Obtain information about the registrations and deregistrations of a specific account.\n',
      responses: {
        '200': {
          description: 'Return the account registration content.',
          content: { 'application/json': { schema: resolver(AccountRegistrationContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ stake_address: 'string' })),
    validator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 21474836'),
        'order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:stake_address/withdrawals',
    describeRoute({
      tags: ['Cardano » Accounts'],
      summary: 'Account withdrawal history',
      description: 'Obtain information about the withdrawals of a specific account.\n',
      responses: {
        '200': {
          description: 'Return the account withdrawal content.',
          content: { 'application/json': { schema: resolver(AccountWithdrawalContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ stake_address: 'string' })),
    validator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 21474836'),
        'order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:stake_address/mirs',
    describeRoute({
      tags: ['Cardano » Accounts'],
      summary: 'Account MIR history',
      description: 'Obtain information about the MIRs of a specific account.\n',
      responses: {
        '200': {
          description: 'Return the account MIR content.',
          content: { 'application/json': { schema: resolver(AccountMirContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ stake_address: 'string' })),
    validator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 21474836'),
        'order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:stake_address/addresses',
    describeRoute({
      tags: ['Cardano » Accounts'],
      summary: 'Account associated addresses',
      description:
        'Obtain information about the addresses of a specific account.\n<b>Be careful</b>, as an account could be part of a mangled address and does not necessarily mean the addresses are owned by user as the account.\n',
      responses: {
        '200': {
          description: 'Return the account addresses content',
          content: { 'application/json': { schema: resolver(AccountAddressesContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ stake_address: 'string' })),
    validator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 21474836'),
        'order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:stake_address/addresses/assets',
    describeRoute({
      tags: ['Cardano » Accounts'],
      summary: 'Assets associated with the account addresses',
      description:
        'Obtain information about assets associated with addresses of a specific account.\n<b>Be careful</b>, as an account could be part of a mangled address and does not necessarily mean the addresses are owned by user as the account.\n',
      responses: {
        '200': {
          description: 'Return the account addresses content',
          content: { 'application/json': { schema: resolver(AccountAddressesAssetsSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ stake_address: 'string' })),
    validator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 21474836'),
        'order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:stake_address/addresses/total',
    describeRoute({
      tags: ['Cardano » Accounts'],
      summary: 'Detailed information about account associated addresses',
      description:
        'Obtain summed details about all addresses associated with a given account.\n<b>Be careful</b>, as an account could be part of a mangled address and does not necessarily mean the addresses are owned by user as the account.\n',
      responses: {
        '200': {
          description: 'Return the Address details.',
          content: { 'application/json': { schema: resolver(AccountAddressesTotalSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ stake_address: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:stake_address/utxos',
    describeRoute({
      tags: ['Cardano » Accounts'],
      summary: 'Account UTXOs',
      description: 'UTXOs associated with the account.\n',
      responses: {
        '200': {
          description: 'Return the account UTXOs content',
          content: { 'application/json': { schema: resolver(AccountUtxoContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ stake_address: 'string' })),
    validator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 21474836'),
        'order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:stake_address/transactions',
    describeRoute({
      tags: ['Cardano » Accounts'],
      summary: 'Account transactions',
      description: 'Transactions associated with the stake address.',
      responses: {
        '200': {
          description: 'Return the list of account transactions',
          content: { 'application/json': { schema: resolver(AccountTransactionsContentSchema) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', type({ stake_address: 'string' })),
    validator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 21474836'),
        'order?': "'asc' | 'desc'",
        'from?': 'string',
        'to?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
