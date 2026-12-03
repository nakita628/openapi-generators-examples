import { Schema } from 'effect'

export const EmptySchema = Schema.Struct({})

export type EmptySchema = Schema.Schema.Type<typeof EmptySchema>
