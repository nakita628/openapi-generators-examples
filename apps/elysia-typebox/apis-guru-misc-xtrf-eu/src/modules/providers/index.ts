import { Elysia, t } from 'elysia'
import { ProvidersModel } from './model'

export const providers = new Elysia()
  .get('/providers/ids', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.getAllIds_5Query,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: "Returns providers' internal identifiers.",
      description: "Returns providers' internal identifiers.",
      operationId: 'getAllIds_5',
    },
  })
  .get('/providers/persons/ids', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.getAllIds_4Query,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: "Returns persons' internal identifiers.",
      description: "Returns persons' internal identifiers.",
      operationId: 'getAllIds_4',
    },
  })
  .get('/providers/persons/:personId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getById_4Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: 'Returns person details.',
      description: 'Returns person details.',
      operationId: 'getById_4',
    },
  })
  .delete('/providers/persons/:personId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.delete_8Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: 'Removes a person.',
      description: 'Removes a person.',
      operationId: 'delete_8',
    },
  })
  .get('/providers/persons/:personId/contact', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getContact_2Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: 'Returns contact of a given person.',
      description: 'Returns contact of a given person.',
      operationId: 'getContact_2',
    },
  })
  .get('/providers/persons/:personId/customFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getCustomFields_2Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: 'Returns custom fields of a given person.',
      description: 'Returns custom fields of a given person.',
      operationId: 'getCustomFields_2',
    },
  })
  .post('/providers/persons/:personId/notification/invitation', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.sendInvitationsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: 'Sends invitation to Vendor Portal.',
      description: 'Sends invitation to Vendor Portal.',
      operationId: 'sendInvitations',
    },
  })
  .delete('/providers/priceLists/:priceListId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.delete_9Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: 'Removes a provider price list.',
      description: 'Removes a provider price list.',
      operationId: 'delete_9',
    },
  })
  .get('/providers/:providerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getById_5Params,
    query: ProvidersModel.getById_5Query,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: 'Returns provider details.',
      description: 'Returns provider details.',
      operationId: 'getById_5',
    },
  })
  .delete('/providers/:providerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.delete_10Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: 'Removes a provider.',
      description: 'Removes a provider.',
      operationId: 'delete_10',
    },
  })
  .get('/providers/:providerId/address', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getAddress_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: 'Returns address of a given provider.',
      description: 'Returns address of a given provider.',
      operationId: 'getAddress_1',
    },
  })
  .get('/providers/:providerId/competencies', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getCompetenciesParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: 'Returns competencies of a given provider.',
      description: 'Returns competencies of a given provider.',
      operationId: 'getCompetencies',
    },
  })
  .get('/providers/:providerId/contact', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getContact_3Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: 'Returns contact of a given provider.',
      description: 'Returns contact of a given provider.',
      operationId: 'getContact_3',
    },
  })
  .get('/providers/:providerId/correspondenceAddress', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getCorrespondenceAddress_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: 'Returns correspondence address of a given provider.',
      description: 'Returns correspondence address of a given provider.',
      operationId: 'getCorrespondenceAddress_1',
    },
  })
  .get('/providers/:providerId/customFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getCustomFields_3Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: 'Returns custom fields of a given provider.',
      description: 'Returns custom fields of a given provider.',
      operationId: 'getCustomFields_3',
    },
  })
  .post('/providers/:providerId/notification/invitation', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.sendInvitations_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendors'],
      summary: 'Sends invitations to Vendor Portal.',
      description: 'Sends invitations to Vendor Portal.',
      operationId: 'sendInvitations_1',
    },
  })
