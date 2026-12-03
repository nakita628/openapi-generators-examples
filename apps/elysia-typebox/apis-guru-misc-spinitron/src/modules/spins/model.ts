import { t, type UnwrapSchema } from 'elysia'
import {
  BaseIndexResponseSchema,
  SpinSchema,
  ValidationErrorSchema,
} from '../../components/schemas'

export const SpinsModel = {
  getSpinsQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    playlist_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    show_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    fields: t.Optional(t.Array(t.String())),
    expand: t.Optional(t.Array(t.String())),
  }),
  getSpinsResponse200: t.Intersect([
    BaseIndexResponseSchema,
    t.Object({ items: t.Optional(t.Array(SpinSchema)) }),
  ]),
  postSpinsBody: t.Object({
    artist: t.String(),
    composer: t.Optional(t.String()),
    duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    genre: t.Optional(t.String()),
    isrc: t.Optional(t.String()),
    label: t.Optional(t.String()),
    live: t.Optional(
      t.BooleanString({
        description:
          'Only when automation params are configured with the "Pass through" mode.\nEnables "live assist" mode. Default mode is "full automation".\n',
      }),
    ),
    release: t.Optional(t.String()),
    song: t.String(),
    start: t.Optional(t.Date()),
  }),
  postSpinsResponse422: t.Array(ValidationErrorSchema),
  getSpinsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getSpinsByIdQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    expand: t.Optional(t.Array(t.String())),
  }),
} as const

export type SpinsModel = { [k in keyof typeof SpinsModel]: UnwrapSchema<(typeof SpinsModel)[k]> }
