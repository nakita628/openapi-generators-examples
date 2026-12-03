import { Elysia } from 'elysia'
import {
  ErrorDetailsSchema,
  LicenseSchema,
  NotFoundSchema,
  ResourceIdSchema,
  UnauthenticatedSchema,
} from '../../components/schemas'
import { LicensesModel } from './model'

export const licenses = new Elysia()
  .model({
    ErrorDetails: ErrorDetailsSchema,
    License: LicenseSchema,
    NotFound: NotFoundSchema,
    ResourceId: ResourceIdSchema,
    Unauthenticated: UnauthenticatedSchema,
  })
  .get('/licenses', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: LicensesModel.getLicensesHeaders,
    response: {
      200: LicensesModel.getLicensesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Licenses'],
      summary: 'Retrieve a list of licenses',
      description: 'Retrieve a list of licenses\n',
      operationId: 'getLicenses',
    },
  })
