import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MissionStickerRequestSchema = z
  .object({
    to: z.string().meta({ description: 'Destination user ID' }),
    productId: z.string().meta({ description: 'Package ID for a set of stickers' }),
    productType: z.string().meta({ description: '`STICKER`', examples: ['STICKER'] }),
    sendPresentMessage: z.boolean().meta({ description: '`false`', examples: [false] }),
  })
  .meta({
    description: 'Send mission stickers (v3)',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#send-mission-stickers-v3',
    },
  })

export type MissionStickerRequest = z.infer<typeof MissionStickerRequestSchema>

export const ErrorResponseSchema = z
  .object({
    message: z.string().meta({ description: 'Message containing information about the error.' }),
  })
  .meta({
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#send-mission-stickers-v3',
    },
  })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const BearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'Channel access token',
}

export const postShopV3MissionHandler = defineHandler({ json: MissionStickerRequestSchema })
