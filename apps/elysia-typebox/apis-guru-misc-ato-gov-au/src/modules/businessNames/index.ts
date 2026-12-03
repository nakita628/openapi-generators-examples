import { Elysia } from 'elysia'
import {
  BusinessNameSchema,
  ErrorDetailsSchema,
  NotFoundSchema,
  ResourceIdSchema,
  UnauthenticatedSchema,
} from '../../components/schemas'
import { BusinessNamesModel } from './model'

export const businessNames = new Elysia()
  .model({
    BusinessName: BusinessNameSchema,
    ErrorDetails: ErrorDetailsSchema,
    NotFound: NotFoundSchema,
    ResourceId: ResourceIdSchema,
    Unauthenticated: UnauthenticatedSchema,
  })
  .get('/business-names', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: BusinessNamesModel.getBusinessNamesHeaders,
    response: {
      200: BusinessNamesModel.getBusinessNamesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Business Names'],
      summary: 'Retrieve a list of business names',
      description: 'Retrieve a list of business names\n',
      operationId: 'getBusinessNames',
    },
  })
