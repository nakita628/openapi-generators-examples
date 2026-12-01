import { Elysia, t } from 'elysia'
import { MissionStickerRequestSchema } from '../../components/schemas'
import { ShopModel } from './model'

export const shop = new Elysia()
  .model({ MissionStickerRequest: MissionStickerRequestSchema })
  .post('/shop/v3/mission', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MissionStickerRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['shop'],
      description: 'Sends a mission sticker.',
      operationId: 'missionStickerV3',
    },
  })
