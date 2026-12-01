import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MissionStickerRequestSchema = v.pipe(
  v.object({
    to: v.pipe(v.string(), v.description('Destination user ID')),
    productId: v.pipe(v.string(), v.description('Package ID for a set of stickers')),
    productType: v.pipe(
      v.string(),
      v.description('`STICKER`'),
      v.metadata({ examples: ['STICKER'] }),
    ),
    sendPresentMessage: v.pipe(
      v.boolean(),
      v.description('`false`'),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.description('Send mission stickers (v3)'),
  v.metadata({
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#send-mission-stickers-v3',
    },
  }),
)

export type MissionStickerRequest = v.InferOutput<typeof MissionStickerRequestSchema>

export const ErrorResponseSchema = v.pipe(
  v.object({
    message: v.pipe(v.string(), v.description('Message containing information about the error.')),
  }),
  v.metadata({
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#send-mission-stickers-v3',
    },
  }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const BearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'Channel access token',
}

export const postShopV3MissionHandler = defineHandler({ json: MissionStickerRequestSchema })
