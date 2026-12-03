import { type } from 'arktype'

export const EmojisSchema = type('unknown')

export type Emojis = typeof EmojisSchema.infer

export const HashtagsSchema = type('unknown')

export type Hashtags = typeof HashtagsSchema.infer

export const ImagesSchema = type('unknown')

export type Images = typeof ImagesSchema.infer

export const InstagramSchema = type('unknown')

export type Instagram = typeof InstagramSchema.infer

export const LinkShorteningSchema = type('unknown')

export type LinkShortening = typeof LinkShorteningSchema.infer
