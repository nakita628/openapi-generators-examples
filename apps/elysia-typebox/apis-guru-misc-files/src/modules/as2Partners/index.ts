import { Elysia, t } from 'elysia'
import { As2PartnerEntitySchema } from '../../components/schemas'
import { As2PartnersModel } from './model'

export const as2Partners = new Elysia()
  .model({ As2PartnerEntity: As2PartnerEntitySchema })
  .get('/as2_partners', ({ query }) => { throw new Error('Not implemented') }, {
    query: As2PartnersModel.GetAs2PartnersQuery,
    response: {
      200: As2PartnersModel.GetAs2PartnersResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['as2_partners'],
      summary: 'List As2 Partners',
      description: 'List As2 Partners',
      operationId: 'GetAs2Partners',
    },
  })
  .post('/as2_partners', ({ body }) => { throw new Error('Not implemented') }, {
    body: As2PartnersModel.PostAs2PartnersBody,
    response: {
      201: 'As2PartnerEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['as2_partners'],
      summary: 'Create As2 Partner',
      description: 'Create As2 Partner',
      operationId: 'PostAs2Partners',
    },
  })
  .get('/as2_partners/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: As2PartnersModel.GetAs2PartnersIdParams,
    response: {
      200: 'As2PartnerEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['as2_partners'],
      summary: 'Show As2 Partner',
      description: 'Show As2 Partner',
      operationId: 'GetAs2PartnersId',
    },
  })
  .delete('/as2_partners/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: As2PartnersModel.DeleteAs2PartnersIdParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['as2_partners'],
      summary: 'Delete As2 Partner',
      description: 'Delete As2 Partner',
      operationId: 'DeleteAs2PartnersId',
    },
  })
  .patch('/as2_partners/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: As2PartnersModel.PatchAs2PartnersIdParams,
    body: As2PartnersModel.PatchAs2PartnersIdBody,
    response: {
      200: 'As2PartnerEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['as2_partners'],
      summary: 'Update As2 Partner',
      description: 'Update As2 Partner',
      operationId: 'PatchAs2PartnersId',
    },
  })
