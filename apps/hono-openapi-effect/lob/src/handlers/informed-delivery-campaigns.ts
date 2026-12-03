import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  UspsCampaignIdSchema,
  _404Response,
  AllInformedDeliveryCampaignsResponse,
  Writeable422Response,
} from '../components'

export const informedDeliveryCampaignsHandler = new Hono()
  .get(
    '/informed_delivery_campaigns',
    describeRoute({
      operationId: 'informed_delivery_campaign_list',
      summary: 'List',
      description: 'List Informed Delivery campaigns',
      tags: ['Informed Delivery Campaign'],
      responses: { '200': AllInformedDeliveryCampaignsResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/informed_delivery_campaigns',
    describeRoute({
      operationId: 'informed_delivery_campaign_create',
      summary: 'Create',
      description: 'Creates a new Informed Delivery campaign',
      tags: ['Informed Delivery Campaign'],
      responses: {
        '200': {
          description: 'Creative created successfully',
          content: { $ref: '#/components/mediaTypes/informed_delivery_campaign' },
        },
        '422': Writeable422Response,
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            quantity: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(2),
                  Schema.isLessThanOrEqualTo(10000000),
                )
                .annotate({
                  description:
                    'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
                }),
            ),
            status: Schema.optionalKey(Schema.String),
            ride_along_url: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^https:\/\/.{5,247}$/),
                Schema.makeFilter((input) => [...input].length >= 10, {
                  expected: 'a string of at least 10 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description:
                  'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
              }),
            ),
            start_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({
                description:
                  'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
              }),
            ),
            brand_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
              }),
            ),
            usps_title: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Unique title for the campaign. One will be auto generated if not provided.',
              }),
            ),
            lob_campaign_id: Schema.optionalKey(
              Schema.NullOr(Schema.String.check(Schema.isPattern(/^cmp_[a-zA-Z0-9]+$/))).annotate({
                description:
                  'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            ride_along_image: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
              }),
            ),
            representative_image: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
              }),
            ),
          }).fields,
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.StructWithRest(
                Schema.Struct({
                  status: Schema.optionalKey(
                    Schema.Literal('pending_approval').annotate({
                      description:
                        'If setting a campaign to `pending_approval` the Informed Delivery campaign will not be active, and you can not send mail using it.\nIt will be editable in this status however, and changes can be made until `approved`.\n**NOTE** that the default status is `approved` which makes the campaign active, but un-editable.\n',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  ['quantity', 'ride_along_image', 'ride_along_url', 'start_date'].every(
                    (key) => key in input,
                  ),
                ),
              ),
            )(input),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/informed_delivery_campaigns/:usps_campaign_id',
    describeRoute({
      operationId: 'informed_delivery_campaign_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing Informed Delivery campaign. You need only supply the `usps_campaign_id` returned in the campaign creation request.',
      tags: ['Informed Delivery Campaign'],
      responses: {
        '200': {
          description: 'Returns a informed delivery campaign object',
          content: { $ref: '#/components/mediaTypes/informed_delivery_campaign' },
        },
        '404': _404Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ usps_campaign_id: UspsCampaignIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/informed_delivery_campaigns/:usps_campaign_id',
    describeRoute({
      operationId: 'informed_delivery_campaign_update',
      summary: 'Update',
      description:
        'Update the details of an existing Informed Delivery campaign.<br> **NOTE:** you can only update a campaign in the `pending_approval` status.',
      tags: ['Informed Delivery Campaign'],
      responses: {
        '200': {
          description: 'Returns an Informed Delivery campaign object',
          content: { $ref: '#/components/mediaTypes/informed_delivery_campaign' },
        },
        '404': _404Response,
        '422': Writeable422Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ usps_campaign_id: UspsCampaignIdSchema })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            ...Schema.Struct({
              quantity: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(2),
                    Schema.isLessThanOrEqualTo(10000000),
                  )
                  .annotate({
                    description:
                      'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
                  }),
              ),
              status: Schema.optionalKey(Schema.String),
              ride_along_url: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^https:\/\/.{5,247}$/),
                  Schema.makeFilter((input) => [...input].length >= 10, {
                    expected: 'a string of at least 10 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({
                  description:
                    'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
                }),
              ),
              start_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description:
                    'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
                }),
              ),
              brand_name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
                }),
              ),
              usps_title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique title for the campaign. One will be auto generated if not provided.',
                }),
              ),
              lob_campaign_id: Schema.optionalKey(
                Schema.NullOr(Schema.String.check(Schema.isPattern(/^cmp_[a-zA-Z0-9]+$/))).annotate(
                  {
                    description:
                      'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
                  },
                ),
              ),
            }).fields,
            ...Schema.Struct({
              ride_along_image: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
                }),
              ),
              representative_image: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
                }),
              ),
            }).fields,
          }).fields,
          ...Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literal('approved').annotate({
                description:
                  'After setting an Informed Delivery campaign to “approved” said campaign will activate, and you can start sending mail using it.\nYou will no longer be able to edit an Informed Delivery campaign in this status.\n',
              }),
            ),
          }).fields,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
