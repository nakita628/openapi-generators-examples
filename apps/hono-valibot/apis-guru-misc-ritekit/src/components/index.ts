import * as v from 'valibot'

export const EmojisSchema = v.any()

export type Emojis = v.InferOutput<typeof EmojisSchema>

export const HashtagsSchema = v.any()

export type Hashtags = v.InferOutput<typeof HashtagsSchema>

export const ImagesSchema = v.any()

export type Images = v.InferOutput<typeof ImagesSchema>

export const InstagramSchema = v.any()

export type Instagram = v.InferOutput<typeof InstagramSchema>

export const LinkShorteningSchema = v.any()

export type LinkShortening = v.InferOutput<typeof LinkShorteningSchema>
