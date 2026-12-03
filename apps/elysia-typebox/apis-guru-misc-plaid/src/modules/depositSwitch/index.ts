import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AccessTokenSchema,
  DepositSwitchAddressDataSchema,
  DepositSwitchAltCreateRequestSchema,
  DepositSwitchAltCreateResponseSchema,
  DepositSwitchCreateRequestSchema,
  DepositSwitchCreateRequestOptionsSchema,
  DepositSwitchCreateResponseSchema,
  DepositSwitchGetRequestSchema,
  DepositSwitchGetResponseSchema,
  DepositSwitchTargetAccountSchema,
  DepositSwitchTargetUserSchema,
  DepositSwitchTokenCreateRequestSchema,
  DepositSwitchTokenCreateResponseSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { DepositSwitchModel } from './model'

export const depositSwitch = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AccessToken: AccessTokenSchema,
    DepositSwitchAddressData: DepositSwitchAddressDataSchema,
    DepositSwitchAltCreateRequest: DepositSwitchAltCreateRequestSchema,
    DepositSwitchAltCreateResponse: DepositSwitchAltCreateResponseSchema,
    DepositSwitchCreateRequest: DepositSwitchCreateRequestSchema,
    DepositSwitchCreateRequestOptions: DepositSwitchCreateRequestOptionsSchema,
    DepositSwitchCreateResponse: DepositSwitchCreateResponseSchema,
    DepositSwitchGetRequest: DepositSwitchGetRequestSchema,
    DepositSwitchGetResponse: DepositSwitchGetResponseSchema,
    DepositSwitchTargetAccount: DepositSwitchTargetAccountSchema,
    DepositSwitchTargetUser: DepositSwitchTargetUserSchema,
    DepositSwitchTokenCreateRequest: DepositSwitchTokenCreateRequestSchema,
    DepositSwitchTokenCreateResponse: DepositSwitchTokenCreateResponseSchema,
    RequestID: RequestIDSchema,
  })
  .post('/deposit_switch/alt/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DepositSwitchAltCreateRequest',
    response: { 200: 'DepositSwitchAltCreateResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Create a deposit switch without using Plaid Exchange',
      description:
        'This endpoint provides an alternative to `/deposit_switch/create` for customers who have not yet fully integrated with Plaid Exchange. Like `/deposit_switch/create`, it creates a deposit switch entity that will be persisted throughout the lifecycle of the switch.',
      operationId: 'depositSwitchAltCreate',
    },
  })
  .post('/deposit_switch/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DepositSwitchCreateRequest',
    response: { 200: 'DepositSwitchCreateResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Create a deposit switch',
      description:
        'This endpoint creates a deposit switch entity that will be persisted throughout the lifecycle of the switch.',
      operationId: 'depositSwitchCreate',
    },
  })
  .post('/deposit_switch/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DepositSwitchGetRequest',
    response: { 200: 'DepositSwitchGetResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve a deposit switch',
      description:
        "This endpoint returns information related to how the user has configured their payroll allocation and the state of the switch. You can use this information to build logic related to the user's direct deposit allocation preferences.",
      operationId: 'depositSwitchGet',
    },
  })
  .post('/deposit_switch/token/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DepositSwitchTokenCreateRequest',
    response: { 200: 'DepositSwitchTokenCreateResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Create a deposit switch token',
      description:
        'In order for the end user to take action, you will need to create a public token representing the deposit switch. This token is used to initialize Link. It can be used one time and expires after 30 minutes.\n',
      operationId: 'depositSwitchTokenCreate',
    },
  })
