import { t, type UnwrapSchema } from 'elysia'
import { CampaignSchema, CmpIdSchema, ListSchema } from '../../components/schemas'

export const CampaignsModel = {
  campaigns_listQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
    include: t.Optional(t.Array(t.String())),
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
  }),
  campaigns_listResponse200: t.Intersect([
    ListSchema,
    t.Object({ data: t.Optional(t.Array(CampaignSchema, { description: 'list of campaigns' })) }),
  ]),
  campaign_createHeaders: t.Object({
    'x-lang-output': t.Optional(t.UnionEnum(['native', 'match'], { default: undefined })),
  }),
  campaign_retrieveParams: t.Object({
    cmp_id: t.String({
      pattern: '^cmp_[a-zA-Z0-9]+$',
      title: 'Campaign id',
      description: 'Unique identifier prefixed with `cmp_`.',
    }),
  }),
  campaign_deleteParams: t.Object({
    cmp_id: t.String({
      pattern: '^cmp_[a-zA-Z0-9]+$',
      title: 'Campaign id',
      description: 'Unique identifier prefixed with `cmp_`.',
    }),
  }),
  campaign_deleteResponse200: t.Object(
    {
      id: t.Optional(CmpIdSchema),
      deleted: t.Optional(
        t.Boolean({ description: 'True if the resource has been successfully deleted.' }),
      ),
    },
    {
      description:
        "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
    },
  ),
  campaign_updateParams: t.Object({
    cmp_id: t.String({
      pattern: '^cmp_[a-zA-Z0-9]+$',
      title: 'Campaign id',
      description: 'Unique identifier prefixed with `cmp_`.',
    }),
  }),
  campaign_sendParams: t.Object({
    cmp_id: t.String({
      pattern: '^cmp_[a-zA-Z0-9]+$',
      title: 'Campaign id',
      description: 'Unique identifier prefixed with `cmp_`.',
    }),
  }),
} as const

export type CampaignsModel = {
  [k in keyof typeof CampaignsModel]: UnwrapSchema<(typeof CampaignsModel)[k]>
}
