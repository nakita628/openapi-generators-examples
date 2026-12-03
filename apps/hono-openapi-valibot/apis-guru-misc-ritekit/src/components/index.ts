import * as v from 'valibot'

export const EmojisSchema = v.pipe(v.any(), v.metadata({ ref: 'Emojis' }))

export type Emojis = v.InferOutput<typeof EmojisSchema>

export const HashtagsSchema = v.pipe(v.any(), v.metadata({ ref: 'Hashtags' }))

export type Hashtags = v.InferOutput<typeof HashtagsSchema>

export const ImagesSchema = v.pipe(v.any(), v.metadata({ ref: 'Images' }))

export type Images = v.InferOutput<typeof ImagesSchema>

export const InstagramSchema = v.pipe(v.any(), v.metadata({ ref: 'Instagram' }))

export type Instagram = v.InferOutput<typeof InstagramSchema>

export const LinkShorteningSchema = v.pipe(v.any(), v.metadata({ ref: 'Link_shortening' }))

export type LinkShortening = v.InferOutput<typeof LinkShorteningSchema>
