import * as z from 'zod'

export const EmojisSchema = z.any().meta({ ref: 'Emojis' })

export type Emojis = z.infer<typeof EmojisSchema>

export const HashtagsSchema = z.any().meta({ ref: 'Hashtags' })

export type Hashtags = z.infer<typeof HashtagsSchema>

export const ImagesSchema = z.any().meta({ ref: 'Images' })

export type Images = z.infer<typeof ImagesSchema>

export const InstagramSchema = z.any().meta({ ref: 'Instagram' })

export type Instagram = z.infer<typeof InstagramSchema>

export const LinkShorteningSchema = z.any().meta({ ref: 'Link_shortening' })

export type LinkShortening = z.infer<typeof LinkShorteningSchema>
