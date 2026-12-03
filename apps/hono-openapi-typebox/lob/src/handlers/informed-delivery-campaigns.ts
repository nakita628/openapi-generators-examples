import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UspsCampaignIdSchema,
  _404Response,
  AllInformedDeliveryCampaignsResponse,
  Writeable422Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Intersect([
          Type.Intersect([
            Type.Object({
              quantity: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 2,
                      () => 'must be >= 2',
                    ),
                    (value) => Number(value) <= 10000000,
                    () => 'must be <= 10000000',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              status: Type.Optional(Type.String()),
              ride_along_url: Type.Optional(
                Type.String({
                  pattern: '^https:\\/\\/.{5,247}$',
                  minLength: 10,
                  maxLength: 255,
                  description:
                    'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
                }),
              ),
              start_date: Type.Optional(
                Type.String({
                  format: 'date',
                  description:
                    'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
                }),
              ),
              brand_name: Type.Optional(
                Type.String({
                  description:
                    'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
                }),
              ),
              usps_title: Type.Optional(
                Type.String({
                  description:
                    'Unique title for the campaign. One will be auto generated if not provided.',
                }),
              ),
              lob_campaign_id: Type.Optional(
                Type.Union([
                  Type.String({
                    pattern: '^cmp_[a-zA-Z0-9]+$',
                    description:
                      'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
                  }),
                  Type.Null(),
                ]),
              ),
            }),
            Type.Object({
              ride_along_image: Type.Optional(
                Type.Object(
                  {},
                  {
                    description:
                      'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
                  },
                ),
              ),
              representative_image: Type.Optional(
                Type.Object(
                  {},
                  {
                    description:
                      'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
                  },
                ),
              ),
            }),
          ]),
          Type.Object({
            status: Type.Optional(
              Type.Literal('pending_approval', {
                description:
                  'If setting a campaign to `pending_approval` the Informed Delivery campaign will not be active, and you can not send mail using it.\nIt will be editable in this status however, and changes can be made until `approved`.\n**NOTE** that the default status is `approved` which makes the campaign active, but un-editable.\n',
              }),
            ),
            quantity: Type.Unknown(),
            ride_along_image: Type.Unknown(),
            ride_along_url: Type.Unknown(),
            start_date: Type.Unknown(),
          }),
        ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ usps_campaign_id: UspsCampaignIdSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ usps_campaign_id: UspsCampaignIdSchema }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Intersect([
          Type.Intersect([
            Type.Object({
              quantity: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 2,
                      () => 'must be >= 2',
                    ),
                    (value) => Number(value) <= 10000000,
                    () => 'must be <= 10000000',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              status: Type.Optional(Type.String()),
              ride_along_url: Type.Optional(
                Type.String({
                  pattern: '^https:\\/\\/.{5,247}$',
                  minLength: 10,
                  maxLength: 255,
                  description:
                    'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
                }),
              ),
              start_date: Type.Optional(
                Type.String({
                  format: 'date',
                  description:
                    'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
                }),
              ),
              brand_name: Type.Optional(
                Type.String({
                  description:
                    'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
                }),
              ),
              usps_title: Type.Optional(
                Type.String({
                  description:
                    'Unique title for the campaign. One will be auto generated if not provided.',
                }),
              ),
              lob_campaign_id: Type.Optional(
                Type.Union([
                  Type.String({
                    pattern: '^cmp_[a-zA-Z0-9]+$',
                    description:
                      'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
                  }),
                  Type.Null(),
                ]),
              ),
            }),
            Type.Object({
              ride_along_image: Type.Optional(
                Type.Object(
                  {},
                  {
                    description:
                      'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
                  },
                ),
              ),
              representative_image: Type.Optional(
                Type.Object(
                  {},
                  {
                    description:
                      'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
                  },
                ),
              ),
            }),
          ]),
          Type.Object({
            status: Type.Optional(
              Type.Literal('approved', {
                description:
                  'After setting an Informed Delivery campaign to “approved” said campaign will activate, and you can start sending mail using it.\nYou will no longer be able to edit an Informed Delivery campaign in this status.\n',
              }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
