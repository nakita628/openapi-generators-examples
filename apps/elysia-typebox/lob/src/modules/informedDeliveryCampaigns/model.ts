import { t, type UnwrapSchema } from 'elysia'
import { ListSchema, ResponseSchema, WritableBaseSchema } from '../../components/schemas'

export const InformedDeliveryCampaignsModel = {
  informed_delivery_campaign_listResponse200: t.Intersect([
    ListSchema,
    t.Object({
      data: t.Optional(
        t.Array(ResponseSchema, { description: 'list of Informed Delivery campaigns' }),
      ),
    }),
  ]),
  informed_delivery_campaign_createBody: t.Intersect([
    WritableBaseSchema,
    t.Object({
      status: t.Optional(
        t.Literal('pending_approval', {
          description:
            'If setting a campaign to `pending_approval` the Informed Delivery campaign will not be active, and you can not send mail using it.\nIt will be editable in this status however, and changes can be made until `approved`.\n**NOTE** that the default status is `approved` which makes the campaign active, but un-editable.\n',
        }),
      ),
    }),
  ]),
  informed_delivery_campaign_retrieveParams: t.Object({
    usps_campaign_id: t.String({
      pattern: '^[0-9]+$',
      example: '1200772869',
      description: 'A numberical string up to 12 characters long.',
    }),
  }),
  informed_delivery_campaign_updateParams: t.Object({
    usps_campaign_id: t.String({
      pattern: '^[0-9]+$',
      example: '1200772869',
      description: 'A numberical string up to 12 characters long.',
    }),
  }),
  informed_delivery_campaign_updateBody: t.Intersect([
    WritableBaseSchema,
    t.Object({
      status: t.Optional(
        t.Literal('approved', {
          description:
            'After setting an Informed Delivery campaign to “approved” said campaign will activate, and you can start sending mail using it.\nYou will no longer be able to edit an Informed Delivery campaign in this status.\n',
        }),
      ),
    }),
  ]),
} as const

export type InformedDeliveryCampaignsModel = {
  [k in keyof typeof InformedDeliveryCampaignsModel]: UnwrapSchema<
    (typeof InformedDeliveryCampaignsModel)[k]
  >
}
