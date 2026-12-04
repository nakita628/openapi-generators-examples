import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  IPListEntrySchema,
  IPListModeSchema,
  IPListTypeSchema,
} from '../../components/schemas'
import { IplistsModel } from './model'

export const iplists = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    IPListEntry: IPListEntrySchema,
    IPListMode: IPListModeSchema,
    IPListType: IPListTypeSchema,
  })
  .get('/iplists/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IplistsModel.get_ip_list_entriesParams,
    query: IplistsModel.get_ip_list_entriesQuery,
    response: {
      200: IplistsModel.get_ip_list_entriesResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['IP Lists'],
      summary: 'Get IP list entries',
      description: 'Returns an array with one or more IP list entry',
      operationId: 'get_ip_list_entries',
    },
  })
  .post('/iplists/:type', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IplistsModel.add_ip_list_entryParams,
    body: 'IPListEntry',
    response: {
      201: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['IP Lists'],
      summary: 'Add a new IP list entry',
      description: 'Add an IP address or a CIDR network to a supported list',
      operationId: 'add_ip_list_entry',
    },
  })
  .get('/iplists/:type/:ipornet', ({ params }) => { throw new Error('Not implemented') }, {
    params: IplistsModel.get_ip_list_by_ipornetParams,
    response: {
      200: 'IPListEntry',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['IP Lists'],
      summary: 'Find entry by ipornet',
      description: 'Returns the entry with the given ipornet if it exists.',
      operationId: 'get_ip_list_by_ipornet',
    },
  })
  .put('/iplists/:type/:ipornet', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IplistsModel.update_ip_list_entryParams,
    body: 'IPListEntry',
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['IP Lists'],
      summary: 'Update IP list entry',
      description: 'Updates an existing IP list entry',
      operationId: 'update_ip_list_entry',
    },
  })
  .delete('/iplists/:type/:ipornet', ({ params }) => { throw new Error('Not implemented') }, {
    params: IplistsModel.delete_ip_list_entryParams,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['IP Lists'],
      summary: 'Delete IP list entry',
      description: 'Deletes an existing IP list entry',
      operationId: 'delete_ip_list_entry',
    },
  })
