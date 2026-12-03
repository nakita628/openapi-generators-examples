import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  ClientErrorSchema,
  ClientErrorResponseSchema,
  CountrySchema,
  PartnerSchema,
  PartnerListSchema,
  PartnerUpsertSchema,
  ServerErrorSchema,
  ServerErrorResponseSchema,
  ValidationErrorSchema,
  ValidationErrorResponseSchema,
} from '../../components/schemas'
import { PartnersModel } from './model'

export const partners = new Elysia()
  .model({
    Address: AddressSchema,
    ClientError: ClientErrorSchema,
    ClientErrorResponse: ClientErrorResponseSchema,
    Country: CountrySchema,
    Partner: PartnerSchema,
    PartnerList: PartnerListSchema,
    PartnerUpsert: PartnerUpsertSchema,
    ServerError: ServerErrorSchema,
    ServerErrorResponse: ServerErrorResponseSchema,
    ValidationError: ValidationErrorSchema,
    ValidationErrorResponse: ValidationErrorResponseSchema,
  })
  .get('/partners', ({ query }) => { throw new Error('Not implemented') }, {
    query: PartnersModel.ListPartnerQuery,
    response: {
      200: 'PartnerList',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Partner'],
      summary: 'List all partners',
      description:
        'Returns a list of your partners. The partners are returned sorted by creation date, with the most recent partners appearing first.',
      operationId: 'ListPartner',
    },
  })
  .post('/partners', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PartnerUpsert',
    response: {
      201: 'Partner',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      403: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Partner'],
      summary: 'Create a partner',
      description: 'Create a new partner. Returns a partner object if the create is succeded.',
      operationId: 'CreatePartner',
    },
  })
  .get('/partners/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PartnersModel.GetPartnerParams,
    response: {
      200: 'Partner',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Partner'],
      summary: 'Retrieve a partner',
      description: 'Retrieves the details of an existing partner.',
      operationId: 'GetPartner',
    },
  })
  .put('/partners/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PartnersModel.UpdatePartnerParams,
    body: 'PartnerUpsert',
    response: {
      200: 'Partner',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      403: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Partner'],
      summary: 'Update a partner',
      description:
        'Update an existing partner. Returns a partner object if the update is succeded.',
      operationId: 'UpdatePartner',
    },
  })
  .delete('/partners/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PartnersModel.DeletePartnerParams,
    response: {
      204: t.Void(),
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      403: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Partner'],
      summary: 'Delete a partner',
      description: 'Delete an existing partner.',
      operationId: 'DeletePartner',
    },
  })
