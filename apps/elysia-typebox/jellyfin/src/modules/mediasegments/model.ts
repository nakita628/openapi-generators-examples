import { t, type UnwrapSchema } from 'elysia'

export const MediasegmentsModel = {
  GetItemSegmentsParams: t.Object({ itemId: t.String({ format: 'uuid' }) }),
  GetItemSegmentsQuery: t.Object({
    includeSegmentTypes: t.Optional(
      t.Array(
        t.UnionEnum(['Unknown', 'Commercial', 'Preview', 'Recap', 'Outro', 'Intro'], {
          description:
            'Defines the types of content an individual Jellyfin.Database.Implementations.Entities.MediaSegment represents.',
          default: undefined,
        }),
      ),
    ),
  }),
} as const

export type MediasegmentsModel = {
  [k in keyof typeof MediasegmentsModel]: UnwrapSchema<(typeof MediasegmentsModel)[k]>
}
