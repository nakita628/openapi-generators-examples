import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.intersection(
        z.intersection(
          z.object({
            quantity: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(2).max(10000000),
              )
              .meta({
                description:
                  'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
              })
              .exactOptional(),
            status: z.string().exactOptional(),
            ride_along_url: z
              .string()
              .regex(/^https:\/\/.{5,247}$/)
              .min(10)
              .max(255)
              .meta({
                description:
                  'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
              })
              .exactOptional(),
            start_date: z.iso
              .date()
              .meta({
                description:
                  'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
              })
              .exactOptional(),
            brand_name: z
              .string()
              .meta({
                description:
                  'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
              })
              .exactOptional(),
            usps_title: z
              .string()
              .meta({
                description:
                  'Unique title for the campaign. One will be auto generated if not provided.',
              })
              .exactOptional(),
            lob_campaign_id: z
              .string()
              .regex(/^cmp_[a-zA-Z0-9]+$/)
              .nullable()
              .meta({
                description:
                  'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
              })
              .exactOptional(),
          }),
          z.object({
            ride_along_image: z
              .object({})
              .meta({
                description:
                  'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
              })
              .exactOptional(),
            representative_image: z
              .object({})
              .meta({
                description:
                  'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
              })
              .exactOptional(),
          }),
        ),
        z
          .looseObject({
            status: z
              .literal('pending_approval')
              .meta({
                description:
                  'If setting a campaign to `pending_approval` the Informed Delivery campaign will not be active, and you can not send mail using it.\nIt will be editable in this status however, and changes can be made until `approved`.\n**NOTE** that the default status is `approved` which makes the campaign active, but un-editable.\n',
              })
              .exactOptional(),
          })
          .refine((val) =>
            ['quantity', 'ride_along_image', 'ride_along_url', 'start_date'].every(
              (key) => key in val,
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
    validator('param', z.object({ usps_campaign_id: UspsCampaignIdSchema })),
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
    validator('param', z.object({ usps_campaign_id: UspsCampaignIdSchema })),
    validator(
      'form',
      z.intersection(
        z.intersection(
          z.object({
            quantity: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(2).max(10000000),
              )
              .meta({
                description:
                  'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
              })
              .exactOptional(),
            status: z.string().exactOptional(),
            ride_along_url: z
              .string()
              .regex(/^https:\/\/.{5,247}$/)
              .min(10)
              .max(255)
              .meta({
                description:
                  'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
              })
              .exactOptional(),
            start_date: z.iso
              .date()
              .meta({
                description:
                  'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
              })
              .exactOptional(),
            brand_name: z
              .string()
              .meta({
                description:
                  'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
              })
              .exactOptional(),
            usps_title: z
              .string()
              .meta({
                description:
                  'Unique title for the campaign. One will be auto generated if not provided.',
              })
              .exactOptional(),
            lob_campaign_id: z
              .string()
              .regex(/^cmp_[a-zA-Z0-9]+$/)
              .nullable()
              .meta({
                description:
                  'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
              })
              .exactOptional(),
          }),
          z.object({
            ride_along_image: z
              .object({})
              .meta({
                description:
                  'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
              })
              .exactOptional(),
            representative_image: z
              .object({})
              .meta({
                description:
                  'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
              })
              .exactOptional(),
          }),
        ),
        z.object({
          status: z
            .literal('approved')
            .meta({
              description:
                'After setting an Informed Delivery campaign to “approved” said campaign will activate, and you can start sending mail using it.\nYou will no longer be able to edit an Informed Delivery campaign in this status.\n',
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
