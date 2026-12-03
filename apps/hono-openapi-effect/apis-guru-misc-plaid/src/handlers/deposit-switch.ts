import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DepositSwitchAltCreateRequestSchema,
  DepositSwitchAltCreateResponseSchema,
  DepositSwitchCreateRequestSchema,
  DepositSwitchCreateResponseSchema,
  DepositSwitchGetRequestSchema,
  DepositSwitchGetResponseSchema,
  DepositSwitchTokenCreateRequestSchema,
  DepositSwitchTokenCreateResponseSchema,
} from '../components'

export const depositSwitchHandler = new Hono()
  .post(
    '/deposit_switch/alt/create',
    describeRoute({
      description:
        'This endpoint provides an alternative to `/deposit_switch/create` for customers who have not yet fully integrated with Plaid Exchange. Like `/deposit_switch/create`, it creates a deposit switch entity that will be persisted throughout the lifecycle of the switch.',
      externalDocs: { url: '/deposit-switch/reference#deposit_switchaltcreate' },
      operationId: 'depositSwitchAltCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    deposit_switch_id: 'c7jMwPPManIwy9rwMewWP7lpb4pKRbtrbMomp',
                    request_id: 'lMjeOeu9X1VUh1F',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DepositSwitchAltCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a deposit switch without using Plaid Exchange',
      tags: ['plaid'],
    }),
    validator('json', Schema.toStandardSchemaV1(DepositSwitchAltCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deposit_switch/create',
    describeRoute({
      description:
        'This endpoint creates a deposit switch entity that will be persisted throughout the lifecycle of the switch.',
      externalDocs: { url: '/deposit-switch/reference#deposit_switchcreate' },
      operationId: 'depositSwitchCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    deposit_switch_id: 'c7jMwPPManIwy9rwMewWP7lpb4pKRbtrbMomp',
                    request_id: 'lMjeOeu9X1VUh1F',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DepositSwitchCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a deposit switch',
      tags: ['plaid'],
    }),
    validator('json', Schema.toStandardSchemaV1(DepositSwitchCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deposit_switch/get',
    describeRoute({
      description:
        "This endpoint returns information related to how the user has configured their payroll allocation and the state of the switch. You can use this information to build logic related to the user's direct deposit allocation preferences.",
      externalDocs: { url: '/deposit-switch/reference#deposit_switchget' },
      operationId: 'depositSwitchGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    account_has_multiple_allocations: true,
                    amount_allocated: null,
                    date_completed: '2019-11-01',
                    date_created: '2019-11-01',
                    deposit_switch_id: 'LjDyMfMkVpqLmEm1VR7bQikR3BX5hEMdRAkq1',
                    employer_id: 'pqLmEm1VR7bQi11231',
                    employer_name: 'COMPANY INC',
                    institution_id: 'ins_1',
                    institution_name: 'Bank of America',
                    is_allocated_remainder: false,
                    percent_allocated: 50,
                    request_id: 'lMjeOeu9X1VUh1F',
                    state: 'completed',
                    switch_method: 'instant',
                    target_account_id: 'bX5hEMdRAkq1QikR3BLjDyMfMkVpqLmEm1VR7',
                    target_item_id: 'MdRAkq1QikR3BLjDyMfMkVpqLmEm1VR7bX5hE',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DepositSwitchGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a deposit switch',
      tags: ['plaid'],
    }),
    validator('json', Schema.toStandardSchemaV1(DepositSwitchGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deposit_switch/token/create',
    describeRoute({
      description:
        'In order for the end user to take action, you will need to create a public token representing the deposit switch. This token is used to initialize Link. It can be used one time and expires after 30 minutes.\n',
      externalDocs: { url: '/deposit-switch/reference#deposit_switchtokencreate' },
      operationId: 'depositSwitchTokenCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    deposit_switch_token:
                      'deposit-switch-sandbox-3e5cacca-10a6-11ea-bcdb-6003089acac0',
                    deposit_switch_token_expiration_time: '2019-12-31T12:01:37Z',
                    request_id: '68MvHx4Ub5NYoXt',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DepositSwitchTokenCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a deposit switch token',
      tags: ['plaid'],
    }),
    validator('json', Schema.toStandardSchemaV1(DepositSwitchTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
