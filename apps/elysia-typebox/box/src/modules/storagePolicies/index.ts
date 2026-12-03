import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  StoragePoliciesSchema,
  StoragePolicySchema,
  StoragePolicyMiniSchema,
} from '../../components/schemas'
import { StoragePoliciesModel } from './model'

export const storagePolicies = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    StoragePolicies: StoragePoliciesSchema,
    StoragePolicy: StoragePolicySchema,
    StoragePolicyMini: StoragePolicyMiniSchema,
  })
  .get('/storage_policies', ({ query }) => { throw new Error('Not implemented') }, {
    query: StoragePoliciesModel.get_storage_policiesQuery,
    response: { 200: 'StoragePolicies', default: 'ClientError' },
    detail: {
      tags: ['Standard and Zones Storage Policies'],
      summary: 'List storage policies',
      description: 'Fetches all the storage policies in the enterprise.',
      operationId: 'get_storage_policies',
    },
  })
  .get('/storage_policies/:storage_policy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StoragePoliciesModel.get_storage_policies_idParams,
    response: { 200: 'StoragePolicy', default: 'ClientError' },
    detail: {
      tags: ['Standard and Zones Storage Policies'],
      summary: 'Get storage policy',
      description: 'Fetches a specific storage policy.',
      operationId: 'get_storage_policies_id',
    },
  })
