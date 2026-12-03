import { Elysia } from 'elysia'
import {
  DefsAppIdSchema,
  DefsBotIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
} from '../../components/schemas'
import { BotsInfoModel } from './model'

export const botsInfo = new Elysia()
  .model({
    DefsAppId: DefsAppIdSchema,
    DefsBotId: DefsBotIdSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsUserId: DefsUserIdSchema,
  })
  .get('/bots.info', ({ query }) => { throw new Error('Not implemented') }, {
    query: BotsInfoModel.bots_infoQuery,
    response: {
      200: BotsInfoModel.bots_infoResponse200,
      default: BotsInfoModel.bots_infoResponsedefault,
    },
    detail: {
      tags: ['bots'],
      description: 'Gets information about a bot user.',
      operationId: 'bots_info',
      security: [{ slackAuth: ['users:read'] }],
    },
  })
