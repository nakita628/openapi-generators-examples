import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountTicketSchema,
  AccountTreeRequestSchema,
  AccountTreeResponseSchema,
  ProfileSchema,
  WebpropertySchema,
} from '../../components/schemas'
import { ProvisioningModel } from './model'

export const provisioning = new Elysia()
  .model({
    Account: AccountSchema,
    AccountTicket: AccountTicketSchema,
    AccountTreeRequest: AccountTreeRequestSchema,
    AccountTreeResponse: AccountTreeResponseSchema,
    Profile: ProfileSchema,
    Webproperty: WebpropertySchema,
  })
  .post('/provisioning/createAccountTicket', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ProvisioningModel.analyticsProvisioningCreateAccountTicketQuery,
    body: 'AccountTicket',
    response: { 200: 'AccountTicket' },
    detail: {
      tags: ['provisioning'],
      description: 'Creates an account ticket.',
      operationId: 'analytics.provisioning.createAccountTicket',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.provision'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.provision'],
        },
      ],
    },
  })
  .post('/provisioning/createAccountTree', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ProvisioningModel.analyticsProvisioningCreateAccountTreeQuery,
    body: 'AccountTreeRequest',
    response: { 200: 'AccountTreeResponse' },
    detail: {
      tags: ['provisioning'],
      description: 'Provision account.',
      operationId: 'analytics.provisioning.createAccountTree',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.provision'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.provision'],
        },
      ],
    },
  })
