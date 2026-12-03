import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const EmojisSchema = type('unknown').configure({ ref: 'Emojis' })

export type Emojis = typeof EmojisSchema.infer

export const HashtagsSchema = type('unknown').configure({ ref: 'Hashtags' })

export type Hashtags = typeof HashtagsSchema.infer

export const ImagesSchema = type('unknown').configure({ ref: 'Images' })

export type Images = typeof ImagesSchema.infer

export const InstagramSchema = type('unknown').configure({ ref: 'Instagram' })

export type Instagram = typeof InstagramSchema.infer

export const LinkShorteningSchema = type('unknown').configure({ ref: 'Link_shortening' })

export type LinkShortening = typeof LinkShorteningSchema.infer
