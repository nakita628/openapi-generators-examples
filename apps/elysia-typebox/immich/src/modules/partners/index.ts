import { Elysia, t } from 'elysia'
import {
  PartnerCreateDtoSchema,
  PartnerResponseDtoSchema,
  PartnerUpdateDtoSchema,
  UserAvatarColorSchema,
} from '../../components/schemas'
import { PartnersModel } from './model'

export const partners = new Elysia()
  .model({
    PartnerCreateDto: PartnerCreateDtoSchema,
    PartnerResponseDto: PartnerResponseDtoSchema,
    PartnerUpdateDto: PartnerUpdateDtoSchema,
    UserAvatarColor: UserAvatarColorSchema,
  })
  .get('/partners', ({ query }) => { throw new Error('Not implemented') }, {
    query: PartnersModel.getPartnersQuery,
    response: { 200: PartnersModel.getPartnersResponse200 },
    detail: {
      tags: ['Partners'],
      summary: 'Retrieve partners',
      description: 'Retrieve a list of partners with whom assets are shared.',
      operationId: 'getPartners',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/partners', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PartnerCreateDto',
    response: { 201: 'PartnerResponseDto' },
    detail: {
      tags: ['Partners'],
      summary: 'Create a partner',
      description: 'Create a new partner to share assets with.',
      operationId: 'createPartner',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/partners/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PartnersModel.updatePartnerParams,
    body: 'PartnerUpdateDto',
    response: { 200: 'PartnerResponseDto' },
    detail: {
      tags: ['Partners'],
      summary: 'Update a partner',
      description: "Specify whether a partner's assets should appear in the user's timeline.",
      operationId: 'updatePartner',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/partners/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PartnersModel.removePartnerParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Partners'],
      summary: 'Remove a partner',
      description: 'Stop sharing assets with a partner.',
      operationId: 'removePartner',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
