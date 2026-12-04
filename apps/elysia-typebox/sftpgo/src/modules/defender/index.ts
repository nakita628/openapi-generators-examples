import { Elysia } from 'elysia'
import { ApiResponseSchema, DefenderEntrySchema } from '../../components/schemas'
import { DefenderModel } from './model'

export const defender = new Elysia()
  .model({ ApiResponse: ApiResponseSchema, DefenderEntry: DefenderEntrySchema })
  .get('/defender/hosts', () => { throw new Error('Not implemented') }, {
    response: {
      200: DefenderModel.get_defender_hostsResponse200,
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['defender'],
      summary: 'Get hosts',
      description: 'Returns hosts that are banned or for which some violations have been detected',
      operationId: 'get_defender_hosts',
    },
  })
  .get('/defender/hosts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DefenderModel.get_defender_host_by_idParams,
    response: {
      200: 'DefenderEntry',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['defender'],
      summary: 'Get host by id',
      description: 'Returns the host with the given id, if it exists',
      operationId: 'get_defender_host_by_id',
    },
  })
  .delete('/defender/hosts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DefenderModel.delete_defender_host_by_idParams,
    response: {
      200: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['defender'],
      summary: 'Removes a host from the defender lists',
      description: 'Unbans the specified host or clears its violations',
      operationId: 'delete_defender_host_by_id',
    },
  })
