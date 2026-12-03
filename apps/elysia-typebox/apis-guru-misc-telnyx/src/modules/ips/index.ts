import { Elysia, t } from 'elysia'
import { CreateIpRequestSchema, IpSchema, UpdateIpRequestSchema } from '../../components/schemas'
import { IpsModel } from './model'

export const ips = new Elysia()
  .model({
    CreateIpRequest: CreateIpRequestSchema,
    Ip: IpSchema,
    UpdateIpRequest: UpdateIpRequestSchema,
  })
  .get('/ips', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpsModel.listIpsQuery,
    response: { 200: IpsModel.listIpsResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['IPs'],
      summary: 'List Ips',
      description: 'Get all IPs belonging to the user that match the given filters.',
      operationId: 'listIps',
    },
  })
  .post('/ips', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateIpRequest',
    response: { 201: IpsModel.createIpResponse201, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['IPs'],
      summary: 'Create an Ip',
      description: 'Create a new IP object.',
      operationId: 'createIp',
    },
  })
  .get('/ips/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpsModel.retrieveIpParams,
    response: { 200: IpsModel.retrieveIpResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['IPs'],
      summary: 'Retrieve an Ip',
      description: 'Return the details regarding a specific IP.',
      operationId: 'retrieveIp',
    },
  })
  .delete('/ips/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpsModel.deleteIpParams,
    response: { 200: IpsModel.deleteIpResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['IPs'],
      summary: 'Delete an Ip',
      description: 'Delete an IP.',
      operationId: 'deleteIp',
    },
  })
  .patch('/ips/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpsModel.updateIpParams,
    body: 'UpdateIpRequest',
    response: { 200: IpsModel.updateIpResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['IPs'],
      summary: 'Update an Ip',
      description: 'Update the details of a specific IP.',
      operationId: 'updateIp',
    },
  })
