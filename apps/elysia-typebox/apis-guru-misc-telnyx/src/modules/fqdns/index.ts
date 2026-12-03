import { Elysia, t } from 'elysia'
import {
  CreateFqdnRequestSchema,
  FqdnSchema,
  PaginationMetaSchema,
  UpdateFqdnRequestSchema,
} from '../../components/schemas'
import { FqdnsModel } from './model'

export const fqdns = new Elysia()
  .model({
    CreateFqdnRequest: CreateFqdnRequestSchema,
    Fqdn: FqdnSchema,
    PaginationMeta: PaginationMetaSchema,
    UpdateFqdnRequest: UpdateFqdnRequestSchema,
  })
  .get('/fqdns', ({ query }) => { throw new Error('Not implemented') }, {
    query: FqdnsModel.listFqdnsQuery,
    response: { 200: FqdnsModel.listFqdnsResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['FQDNs'],
      summary: 'List FQDNs',
      description: 'Get all FQDNs belonging to the user that match the given filters.',
      operationId: 'listFqdns',
    },
  })
  .post('/fqdns', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateFqdnRequest',
    response: { 201: FqdnsModel.createFqdnResponse201, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['FQDNs'],
      summary: 'Create an FQDN',
      description: 'Create a new FQDN object.',
      operationId: 'createFqdn',
    },
  })
  .get('/fqdns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FqdnsModel.retrieveFqdnParams,
    response: { 200: FqdnsModel.retrieveFqdnResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['FQDNs'],
      summary: 'Retrieve an FQDN',
      description: 'Return the details regarding a specific FQDN.',
      operationId: 'retrieveFqdn',
    },
  })
  .delete('/fqdns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FqdnsModel.deleteFqdnParams,
    response: { 200: FqdnsModel.deleteFqdnResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['FQDNs'],
      summary: 'Delete an FQDN',
      description: 'Delete an FQDN.',
      operationId: 'deleteFqdn',
    },
  })
  .patch('/fqdns/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FqdnsModel.updateFqdnParams,
    body: 'UpdateFqdnRequest',
    response: { 200: FqdnsModel.updateFqdnResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['FQDNs'],
      summary: 'Update an FQDN',
      description: 'Update the details of a specific FQDN.',
      operationId: 'updateFqdn',
    },
  })
