import { t, type UnwrapSchema } from 'elysia'

export const ProgrammesModel = {
  listProgrammesQuery: t.Object({
    sort: t.Optional(
      t.UnionEnum(
        [
          'group_position',
          'pid',
          'position',
          'promotion',
          'release_date',
          'relevance',
          'scheduled_start',
          'strict_title',
          'title',
          'tree',
        ],
        { default: undefined },
      ),
    ),
    sort_direction: t.Optional(t.UnionEnum(['ascending', 'descending'], { default: undefined })),
    mixin: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'alternate_images',
            'ancestor_titles',
            'availability',
            'available_simulcasts',
            'available_versions',
            'available_webcasts',
            'contributions',
            'duration',
            'genre_groupings',
            'genre_groups',
            'images',
            'is_embeddable',
            'previous_next',
            'programme_type',
            'related_links',
            'titles',
            'versions_availability',
          ],
          { default: undefined },
        ),
      ),
    ),
    audio_described: t.Optional(t.Array(t.UnionEnum(['true', 'false'], { default: undefined }))),
    availability: t.Optional(
      t.Array(t.UnionEnum(['available', 'pending'], { default: undefined })),
    ),
    availability_entity_type: t.Optional(
      t.Array(t.UnionEnum(['episode', 'clip'], { default: undefined })),
    ),
    availability_from: t.Optional(t.Date()),
    availability_type: t.Optional(
      t.Array(t.UnionEnum(['ondemand', 'webcast', 'simulcast'], { default: undefined })),
    ),
    children_of: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    descendants_of: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    duration: t.Optional(t.Array(t.UnionEnum(['short', 'medium', 'long'], { default: undefined }))),
    entity_type: t.Optional(
      t.Array(t.UnionEnum(['brand', 'series', 'episode', 'clip'], { default: undefined })),
    ),
    format: t.Optional(t.Array(t.String())),
    genre: t.Optional(t.Array(t.String())),
    group: t.Optional(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    initial_letter: t.Optional(t.String({ minLength: 1, maxLength: 1 })),
    initial_letter_end: t.Optional(t.String({ minLength: 1, maxLength: 1 })),
    initial_letter_start: t.Optional(t.String({ minLength: 1, maxLength: 1 })),
    initial_letter_strict: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 1 }))),
    item: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    master_brand: t.Optional(t.Array(t.String())),
    media_set: t.Optional(t.String()),
    media_type: t.Optional(t.Array(t.UnionEnum(['audio', 'audio_video'], { default: undefined }))),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 10 })),
    partner_id: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    partner_pid: t.Optional(
      t.Array(
        t.String({
          pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$',
          minLength: 8,
          default: 's0000001',
        }),
      ),
    ),
    payment_type: t.Optional(
      t.Array(t.UnionEnum(['free', 'bbcstore', 'uscansvod'], { default: undefined })),
    ),
    people: t.Optional(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    pid: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    promoted_for: t.Optional(t.String()),
    q: t.Optional(t.String()),
    signed: t.Optional(
      t.Array(t.UnionEnum(['exclusive', 'inclusive', 'exclude'], { default: undefined })),
    ),
    tag_name: t.Optional(t.String()),
    tag_scheme: t.Optional(t.String()),
    tleo: t.Optional(t.Array(t.UnionEnum(['true', 'false'], { default: undefined }))),
    version: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    embargoed: t.Optional(t.UnionEnum(['include', 'exclude', 'only'], { default: undefined })),
  }),
} as const

export type ProgrammesModel = {
  [k in keyof typeof ProgrammesModel]: UnwrapSchema<(typeof ProgrammesModel)[k]>
}
