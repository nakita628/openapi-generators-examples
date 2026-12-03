import { Elysia } from 'elysia'
import {
  AddressDataDtoSchema,
  CartItemDtoSchema,
  InvoiceInformationDtoSchema,
  LinkCreateRequestSchema,
  LinkResponseSchema,
  PageLinkResponseSchema,
  PageableSchema,
  SortSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AddressDataDto: AddressDataDtoSchema,
    CartItemDto: CartItemDtoSchema,
    InvoiceInformationDto: InvoiceInformationDtoSchema,
    LinkCreateRequest: LinkCreateRequestSchema,
    LinkResponse: LinkResponseSchema,
    PageLinkResponse: PageLinkResponseSchema,
    Pageable: PageableSchema,
    Sort: SortSchema,
  })
  .get('/v1/payment-links', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getPaymentLinksQuery,
    response: { 200: 'PageLinkResponse' },
    detail: {
      tags: ['Link Management'],
      summary: 'List all payment links.',
      operationId: 'getPaymentLinks',
      security: [{ getMultipleAuth: [] }],
    },
  })
  .post('/v1/payment-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LinkCreateRequest',
    response: { 200: 'LinkResponse' },
    detail: {
      tags: ['Link Management'],
      summary: 'Create a payment link.',
      operationId: 'createPaymentLink',
      security: [{ createAuth: [] }],
    },
  })
  .get('/v1/payment-links/:linkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPaymentLinkParams,
    response: { 200: 'LinkResponse' },
    detail: {
      tags: ['Link Management'],
      summary: 'Get payment link by id.',
      operationId: 'getPaymentLink',
      security: [{ getSingleAuth: [] }],
    },
  })
  .put('/v1/payment-links/:linkId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updatePaymentLinkParams,
    body: 'LinkCreateRequest',
    response: { 200: 'LinkResponse' },
    detail: {
      tags: ['Link Management'],
      summary: 'Update a payment link.',
      operationId: 'updatePaymentLink',
      security: [{ createAuth: [] }],
    },
  })
