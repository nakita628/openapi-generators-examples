import { Elysia } from 'elysia'
import { AquiferSchema, AquiferSerializerBasicSchema } from '../../components/schemas'
import { AquifersModel } from './model'

export const aquifers = new Elysia()
  .model({ Aquifer: AquiferSchema, AquiferSerializerBasic: AquiferSerializerBasicSchema })
  .get('/aquifers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AquifersModel.aquifers_listQuery,
    response: { 200: AquifersModel.aquifers_listResponse200 },
    detail: {
      tags: ['aquifers'],
      description: 'return a list of aquifers',
      operationId: 'aquifers_list',
    },
  })
  .get('/aquifers/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: AquifersModel.aquifers_names_listQuery,
    response: { 200: AquifersModel.aquifers_names_listResponse200 },
    detail: {
      tags: ['aquifers'],
      description: 'List all aquifers in a simplified format',
      operationId: 'aquifers_names_list',
    },
  })
  .get('/aquifers/:aquifer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AquifersModel.aquifers_readParams,
    response: { 200: 'Aquifer' },
    detail: {
      tags: ['aquifers'],
      description: 'return details of aquifers',
      operationId: 'aquifers_read',
    },
  })
  .get('/aquifers/:aquifer_id/files', ({ params }) => { throw new Error('Not implemented') }, {
    params: AquifersModel.aquifers_files_listParams,
    response: { 200: AquifersModel.aquifers_files_listResponse200 },
    detail: {
      tags: ['aquifers'],
      description: 'list files found for the aquifer identified in the uri',
      operationId: 'aquifers_files_list',
    },
  })
