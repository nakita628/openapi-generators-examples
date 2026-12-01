import { t } from 'elysia'

export const MissionStickerRequestSchema = t.Object(
  {
    to: t.String({ description: 'Destination user ID' }),
    productId: t.String({ description: 'Package ID for a set of stickers' }),
    productType: t.String({ example: 'STICKER', description: '`STICKER`' }),
    sendPresentMessage: t.Boolean({ example: false, description: '`false`' }),
  },
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#send-mission-stickers-v3',
    },
    description: 'Send mission stickers (v3)',
  },
)

export const ErrorResponseSchema = t.Object(
  { message: t.String({ description: 'Message containing information about the error.' }) },
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#send-mission-stickers-v3',
    },
  },
)
