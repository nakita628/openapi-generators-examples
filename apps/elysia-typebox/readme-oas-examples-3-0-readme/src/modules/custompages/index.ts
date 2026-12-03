import { Elysia, t } from 'elysia'
import {
  BaseErrorSchema,
  CustomPageSchema,
  ErrorAPIKEYEMPTYSchema,
  ErrorAPIKEYMISMATCHSchema,
  ErrorAPIKEYNOTFOUNDSchema,
  ErrorCUSTOMPAGEINVALIDSchema,
  ErrorCUSTOMPAGENOTFOUNDSchema,
} from '../../components/schemas'
import { CustompagesModel } from './model'

export const custompages = new Elysia()
  .model({
    BaseError: BaseErrorSchema,
    CustomPage: CustomPageSchema,
    ErrorAPIKEYEMPTY: ErrorAPIKEYEMPTYSchema,
    ErrorAPIKEYMISMATCH: ErrorAPIKEYMISMATCHSchema,
    ErrorAPIKEYNOTFOUND: ErrorAPIKEYNOTFOUNDSchema,
    ErrorCUSTOMPAGEINVALID: ErrorCUSTOMPAGEINVALIDSchema,
    ErrorCUSTOMPAGENOTFOUND: ErrorCUSTOMPAGENOTFOUNDSchema,
  })
  .get('/custompages', ({ query }) => { throw new Error('Not implemented') }, {
    query: CustompagesModel.getCustomPagesQuery,
    response: {
      200: t.Void(),
      401: CustompagesModel.getCustomPagesResponse401,
      403: CustompagesModel.getCustomPagesResponse403,
    },
    detail: {
      tags: ['Custom Pages'],
      summary: 'Get custom pages',
      description: 'Returns a list of custom pages.',
      operationId: 'getCustomPages',
      security: [{ apiKey: [] }],
    },
  })
  .post('/custompages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomPage',
    response: {
      201: t.Void(),
      400: 'ErrorCUSTOMPAGEINVALID',
      401: CustompagesModel.createCustomPageResponse401,
      403: CustompagesModel.createCustomPageResponse403,
    },
    detail: {
      tags: ['Custom Pages'],
      summary: 'Create custom page',
      description: 'Create a new custom page inside of this project.',
      operationId: 'createCustomPage',
      security: [{ apiKey: [] }],
    },
  })
  .get('/custompages/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustompagesModel.getCustomPageParams,
    response: {
      200: t.Void(),
      401: CustompagesModel.getCustomPageResponse401,
      403: CustompagesModel.getCustomPageResponse403,
      404: 'ErrorCUSTOMPAGENOTFOUND',
    },
    detail: {
      tags: ['Custom Pages'],
      summary: 'Get custom page',
      description: 'Returns the custom page with this slug.',
      operationId: 'getCustomPage',
      security: [{ apiKey: [] }],
    },
  })
  .put('/custompages/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustompagesModel.updateCustomPageParams,
    body: 'CustomPage',
    response: {
      200: t.Void(),
      400: 'ErrorCUSTOMPAGEINVALID',
      401: CustompagesModel.updateCustomPageResponse401,
      403: CustompagesModel.updateCustomPageResponse403,
      404: 'ErrorCUSTOMPAGENOTFOUND',
    },
    detail: {
      tags: ['Custom Pages'],
      summary: 'Update custom page',
      description: 'Update a custom page with this slug.',
      operationId: 'updateCustomPage',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/custompages/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustompagesModel.deleteCustomPageParams,
    response: {
      204: t.Void(),
      401: CustompagesModel.deleteCustomPageResponse401,
      403: CustompagesModel.deleteCustomPageResponse403,
      404: 'ErrorCUSTOMPAGENOTFOUND',
    },
    detail: {
      tags: ['Custom Pages'],
      summary: 'Delete custom page',
      description: 'Delete the custom page with this slug.',
      operationId: 'deleteCustomPage',
      security: [{ apiKey: [] }],
    },
  })
