import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { MissionStickerRequestSchema } from '../components'

export const shopHandler = new Hono().post(
  '/shop/v3/mission',
  describeRoute({
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#send-mission-stickers-v3',
    },
    tags: ['shop'],
    operationId: 'missionStickerV3',
    description: 'Sends a mission sticker.',
    responses: { '200': { description: 'Returns status code 200 and an empty response body.' } },
  }),
  validator('json', Schema.toStandardSchemaV1(MissionStickerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
