import { Schema } from 'effect'

export const EmojisSchema = Schema.Unknown

export type Emojis = Schema.Schema.Type<typeof EmojisSchema>

export const HashtagsSchema = Schema.Unknown

export type Hashtags = Schema.Schema.Type<typeof HashtagsSchema>

export const ImagesSchema = Schema.Unknown

export type Images = Schema.Schema.Type<typeof ImagesSchema>

export const InstagramSchema = Schema.Unknown

export type Instagram = Schema.Schema.Type<typeof InstagramSchema>

export const LinkShorteningSchema = Schema.Unknown

export type LinkShortening = Schema.Schema.Type<typeof LinkShorteningSchema>
