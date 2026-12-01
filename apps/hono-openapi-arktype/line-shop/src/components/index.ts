import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const MissionStickerRequestSchema = type({
  to: type('string').describe('Destination user ID'),
  productId: type('string').describe('Package ID for a set of stickers'),
  productType: type('string').describe('`STICKER`'),
  sendPresentMessage: type('boolean').describe('`false`'),
})
  .describe('Send mission stickers (v3)')
  .configure({ ref: 'MissionStickerRequest' })

export type MissionStickerRequest = typeof MissionStickerRequestSchema.infer

export const ErrorResponseSchema = type({
  message: type('string').describe('Message containing information about the error.'),
}).configure({ ref: 'ErrorResponse' })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const BearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'Channel access token',
}
