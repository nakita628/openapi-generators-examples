import { Schema } from 'effect'

export const EmojisSchema = Schema.Unknown.annotate({ identifier: 'Emojis' })

export type Emojis = Schema.Schema.Type<typeof EmojisSchema>

export const HashtagsSchema = Schema.Unknown.annotate({ identifier: 'Hashtags' })

export type Hashtags = Schema.Schema.Type<typeof HashtagsSchema>

export const ImagesSchema = Schema.Unknown.annotate({ identifier: 'Images' })

export type Images = Schema.Schema.Type<typeof ImagesSchema>

export const InstagramSchema = Schema.Unknown.annotate({ identifier: 'Instagram' })

export type Instagram = Schema.Schema.Type<typeof InstagramSchema>

export const LinkShorteningSchema = Schema.Unknown.annotate({ identifier: 'Link_shortening' })

export type LinkShortening = Schema.Schema.Type<typeof LinkShorteningSchema>
