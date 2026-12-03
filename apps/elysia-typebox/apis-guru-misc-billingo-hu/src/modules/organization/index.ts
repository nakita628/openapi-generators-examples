import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  ClientErrorResponseSchema,
  OrganizationDataSchema,
  ServerErrorSchema,
  ServerErrorResponseSchema,
  ValidationErrorSchema,
  ValidationErrorResponseSchema,
} from '../../components/schemas'
import { OrganizationModel } from './model'

export const organization = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ClientErrorResponse: ClientErrorResponseSchema,
    OrganizationData: OrganizationDataSchema,
    ServerError: ServerErrorSchema,
    ServerErrorResponse: ServerErrorResponseSchema,
    ValidationError: ValidationErrorSchema,
    ValidationErrorResponse: ValidationErrorResponseSchema,
  })
  .get('/organization', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'OrganizationData',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Organization'],
      summary: 'Retrieve a organization data.',
      description: 'Retrieves the data of organization.',
      operationId: 'GetOrganizationData',
    },
  })
