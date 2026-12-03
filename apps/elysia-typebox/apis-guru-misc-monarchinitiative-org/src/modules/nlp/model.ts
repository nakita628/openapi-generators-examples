import { t, type UnwrapSchema } from 'elysia'

export const NlpModel = {
  get_annotateQuery: t.Object({
    content: t.Optional(t.String()),
    include_category: t.Optional(t.Array(t.String())),
    exclude_category: t.Optional(t.Array(t.String())),
    min_length: t.Optional(t.String({ default: 4 })),
    longest_only: t.Optional(t.Boolean({ default: false })),
    include_abbreviation: t.Optional(t.Boolean({ default: false })),
    include_acronym: t.Optional(t.Boolean({ default: false })),
    include_numbers: t.Optional(t.Boolean({ default: false })),
  }),
  post_annotateQuery: t.Object({
    content: t.Optional(t.String()),
    include_category: t.Optional(t.Array(t.String())),
    exclude_category: t.Optional(t.Array(t.String())),
    min_length: t.Optional(t.String({ default: 4 })),
    longest_only: t.Optional(t.Boolean({ default: false })),
    include_abbreviation: t.Optional(t.Boolean({ default: false })),
    include_acronym: t.Optional(t.Boolean({ default: false })),
    include_numbers: t.Optional(t.Boolean({ default: false })),
  }),
  get_annotate_entitiesQuery: t.Object({
    content: t.Optional(t.String()),
    include_category: t.Optional(t.Array(t.String())),
    exclude_category: t.Optional(t.Array(t.String())),
    min_length: t.Optional(t.String({ default: 4 })),
    longest_only: t.Optional(t.Boolean({ default: false })),
    include_abbreviation: t.Optional(t.Boolean({ default: false })),
    include_acronym: t.Optional(t.Boolean({ default: false })),
    include_numbers: t.Optional(t.Boolean({ default: false })),
  }),
  post_annotate_entitiesQuery: t.Object({
    content: t.Optional(t.String()),
    include_category: t.Optional(t.Array(t.String())),
    exclude_category: t.Optional(t.Array(t.String())),
    min_length: t.Optional(t.String({ default: 4 })),
    longest_only: t.Optional(t.Boolean({ default: false })),
    include_abbreviation: t.Optional(t.Boolean({ default: false })),
    include_acronym: t.Optional(t.Boolean({ default: false })),
    include_numbers: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type NlpModel = { [k in keyof typeof NlpModel]: UnwrapSchema<(typeof NlpModel)[k]> }
