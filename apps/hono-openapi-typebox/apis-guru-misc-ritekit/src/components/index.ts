import { Type, type Static } from 'typebox'

export const EmojisSchema = Type.Any({ ref: 'Emojis' })

export type Emojis = Static<typeof EmojisSchema>

export const HashtagsSchema = Type.Any({ ref: 'Hashtags' })

export type Hashtags = Static<typeof HashtagsSchema>

export const ImagesSchema = Type.Any({ ref: 'Images' })

export type Images = Static<typeof ImagesSchema>

export const InstagramSchema = Type.Any({ ref: 'Instagram' })

export type Instagram = Static<typeof InstagramSchema>

export const LinkShorteningSchema = Type.Any({ ref: 'Link_shortening' })

export type LinkShortening = Static<typeof LinkShorteningSchema>
