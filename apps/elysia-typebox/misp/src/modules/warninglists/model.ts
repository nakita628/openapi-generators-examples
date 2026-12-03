import { t, type UnwrapSchema } from 'elysia'
import { WarninglistSchema } from '../../components/schemas'

export const WarninglistsModel = {
  getWarninglistsResponse200: t.Object({
    Warninglists: t.Optional(t.Array(t.Object({ Warninglist: t.Optional(WarninglistSchema) }))),
  }),
  searchWarninglistsBody: t.Object({
    value: t.Optional(
      t.Union([
        t.String({
          description: 'Search term to be used to match warninglists name, description or type.',
        }),
        t.Null(),
      ]),
    ),
    enabled: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.BooleanString(), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  searchWarninglistsResponse200: t.Object({
    Warninglists: t.Optional(t.Array(t.Object({ Warninglist: t.Optional(WarninglistSchema) }))),
  }),
  toggleEnableWarninglistBody: t.Object({
    id: t.Optional(
      t.Union([
        t.String({ pattern: '^\\d+$', maxLength: 10, example: '3' }),
        t.Array(t.String({ pattern: '^\\d+$', maxLength: 10, example: '3' })),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: '%search term%' }),
        t.Array(t.String({ example: '%search term%' })),
      ]),
    ),
    enabled: t.Optional(t.BooleanString()),
  }),
  toggleEnableWarninglistResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.String({ example: '1 warninglist(s) disabled' })),
  }),
  getWarninglistByIdParams: t.Object({
    warninglistId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '3' }),
  }),
  getWarninglistByIdResponse200: t.Object({ Warninglist: t.Optional(WarninglistSchema) }),
  checkValueWarninglistsMatchesBody: t.Array(t.String({ example: '10.128.0.2' })),
  checkValueWarninglistsMatchesResponse200: t.Object(
    {},
    { example: { '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] } },
  ),
  updateWarninglistsResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Union([t.Boolean(), t.Null()])),
    name: t.Optional(t.String({ example: 'Successfully updated 1 warninglists.' })),
    message: t.Optional(t.String({ example: 'Successfully updated 1 warninglists.' })),
    url: t.Optional(t.String({ example: '/warninglists/update' })),
  }),
} as const

export type WarninglistsModel = {
  [k in keyof typeof WarninglistsModel]: UnwrapSchema<(typeof WarninglistsModel)[k]>
}
