import * as z from 'zod'

export const EmojisSchema = z.any()

export type Emojis = z.infer<typeof EmojisSchema>

export const HashtagsSchema = z.any()

export type Hashtags = z.infer<typeof HashtagsSchema>

export const ImagesSchema = z.any()

export type Images = z.infer<typeof ImagesSchema>

export const InstagramSchema = z.any()

export type Instagram = z.infer<typeof InstagramSchema>

export const LinkShorteningSchema = z.any()

export type LinkShortening = z.infer<typeof LinkShorteningSchema>
