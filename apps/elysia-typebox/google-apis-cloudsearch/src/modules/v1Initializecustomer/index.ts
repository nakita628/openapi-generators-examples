import { Elysia } from 'elysia'
import {
  InitializeCustomerRequestSchema,
  OperationSchema,
  StatusSchema,
} from '../../components/schemas'
import { V1InitializecustomerModel } from './model'

export const v1Initializecustomer = new Elysia()
  .model({
    InitializeCustomerRequest: InitializeCustomerRequestSchema,
    Operation: OperationSchema,
    Status: StatusSchema,
  })
  .post('/v1:initializeCustomer', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1InitializecustomerModel.cloudsearchInitializeCustomerQuery,
    body: 'InitializeCustomerRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['v1'],
      description:
        'Enables `third party` support in Google Cloud Search. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.initializeCustomer',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
        },
      ],
    },
  })
