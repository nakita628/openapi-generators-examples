import { Elysia } from 'elysia'
import { MigrateFlowsModel } from './model'

export const migrateFlows = new Elysia().post(
  '/:Version/:WABA-ID/migrate_flows',
  ({ params, headers, body }) => { throw new Error('Not implemented') },
  {
    params: MigrateFlowsModel.migrateFlowsParams,
    headers: MigrateFlowsModel.migrateFlowsHeaders,
    body: MigrateFlowsModel.migrateFlowsBody,
    response: { 200: MigrateFlowsModel.migrateFlowsResponse200 },
    detail: {
      tags: ['Flows', 'Create Flow'],
      summary: 'Migrate Flows',
      description:
        'Creates a copy of existing flows from source WABA to destination WABA with the same names.',
      operationId: 'migrateFlows',
      security: [{ bearerAuth: [] }],
    },
  },
)
