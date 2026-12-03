import { Type, type Static } from 'typebox'

export const EmojisSchema = Type.Any()

export type Emojis = Static<typeof EmojisSchema>

export const HashtagsSchema = Type.Any()

export type Hashtags = Static<typeof HashtagsSchema>

export const ImagesSchema = Type.Any()

export type Images = Static<typeof ImagesSchema>

export const InstagramSchema = Type.Any()

export type Instagram = Static<typeof InstagramSchema>

export const LinkShorteningSchema = Type.Any()

export type LinkShortening = Static<typeof LinkShorteningSchema>
