import { Elysia } from 'elysia'
import { SosModel } from './model'

export const sos = new Elysia().get('/sos/:bucket/presigned-url', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: SosModel.getSosPresignedUrlParams,
  query: SosModel.getSosPresignedUrlQuery,
  response: { 200: SosModel.getSosPresignedUrlResponse200 },
  detail: {
    tags: ['sos'],
    summary: 'Retrieve Presigned Download URL for SOS object',
    description: 'Generates Presigned Download URL for SOS object',
    operationId: 'get-sos-presigned-url',
  },
})
