import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsTeamSchema } from '../../components/schemas'
import { MigrationExchangeModel } from './model'

export const migrationExchange = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema, DefsTeam: DefsTeamSchema })
  .get('/migration.exchange', ({ query }) => { throw new Error('Not implemented') }, {
    query: MigrationExchangeModel.migration_exchangeQuery,
    response: {
      200: MigrationExchangeModel.migration_exchangeResponse200,
      default: MigrationExchangeModel.migration_exchangeResponsedefault,
    },
    detail: {
      tags: ['migration'],
      description: 'For Enterprise Grid workspaces, map local user IDs to global user IDs',
      operationId: 'migration_exchange',
      security: [{ slackAuth: ['tokens.basic'] }],
    },
  })
