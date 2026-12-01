import { Type, type Static } from 'typebox'

export const MissionStickerRequestSchema = Type.Object(
  {
    to: Type.String({ description: 'Destination user ID' }),
    productId: Type.String({ description: 'Package ID for a set of stickers' }),
    productType: Type.String({ description: '`STICKER`', examples: ['STICKER'] }),
    sendPresentMessage: Type.Boolean({ description: '`false`', examples: [false] }),
  },
  {
    ref: 'MissionStickerRequest',
    description: 'Send mission stickers (v3)',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#send-mission-stickers-v3',
    },
  },
)

export type MissionStickerRequest = Static<typeof MissionStickerRequestSchema>

export const ErrorResponseSchema = Type.Object(
  { message: Type.String({ description: 'Message containing information about the error.' }) },
  {
    ref: 'ErrorResponse',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#send-mission-stickers-v3',
    },
  },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const BearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'Channel access token',
}
