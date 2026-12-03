import { t, type UnwrapSchema } from 'elysia'

export const LinksModel = {
  links_getParams: t.Object({ link_id: t.String() }),
  links_deleteParams: t.Object({ link_id: t.String() }),
  link_updateParams: t.Object({ link_id: t.String() }),
  links_listQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
    'before/after': t.Optional(
      t.Intersect([
        t.Object({
          before: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }),
        t.Union([t.Unknown(), t.Unknown()]),
      ]),
    ),
    campaign_id: t.Optional(
      t.Union([
        t.String({
          pattern: '^(cmp|camp)_[a-zA-Z0-9]+$',
          title: 'campaign_id',
          description:
            'Denotes resources created by the provided campaign id, prefixed with `cmp_`. In the case of snap packs, booklets, and letters with size `us_legal`, however, the campaign id is prefixed with `camp_` instead of `cmp_`.',
        }),
        t.Null(),
      ]),
    ),
    domain_id: t.Optional(t.String({ pattern: '^(dom)_[a-zA-Z0-9]+$' })),
  }),
} as const

export type LinksModel = { [k in keyof typeof LinksModel]: UnwrapSchema<(typeof LinksModel)[k]> }
