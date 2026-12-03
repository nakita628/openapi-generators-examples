import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchTrackerCollectionSchema,
  CarrierSchema,
  DateNoTimeSchema,
  DateTimeSchema,
  LinkDescriptionListSchema,
  TrackerCollectionSchema,
  TrackerIdentifierCollectionSchema,
  TrackerSchema,
  TrackingNumberTypeSchema,
  TrackingStatusSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1ShippingTrackersBatch: t.procedure
    .input(TrackerCollectionSchema)
    .output(BatchTrackerCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShippingTrackers: t.procedure
    .input(
      type({
        transaction_id: 'string',
        'tracking_number?': 'string',
        'account_id?': type('string')
          .and(/^[2-9A-HJ-NP-Z]{13}$/)
          .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters')),
      }),
    )
    .output(TrackerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShippingTrackers: t.procedure
    .input(TrackerCollectionSchema)
    .output(TrackerIdentifierCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShippingTrackersId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[a-zA-Z0-9-_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'account_id?': type('string')
          .and(/^[2-9A-HJ-NP-Z]{13}$/)
          .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters')),
      }),
    )
    .output(TrackerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShippingTrackersId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[a-zA-Z0-9-_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        transaction_id: type('string')
          .and(/^[a-zA-Z0-9]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The PayPal transaction ID.'),
        'tracking_number?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The tracking number for the shipment. Carrier information, `carrier` is required if tracking_number is provided.',
          ),
        'tracking_number_type?': TrackingNumberTypeSchema.describe('The type of tracking number.'),
        status: TrackingStatusSchema,
        'shipment_date?': DateNoTimeSchema.describe(
          'The date when the shipment occurred, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        ),
        'carrier?': CarrierSchema,
        'carrier_name_other?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The name of the carrier for the shipment. Provide this value only if the carrier parameter is OTHER.',
          ),
        'postage_payment_id?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The postage payment ID.'),
        'notify_buyer?': type('boolean').describe(
          'If true , sends an email notification to the buyer of the PayPal transaction. The email contains the tracking information that was uploaded through the API.',
        ),
        'quantity?': type('number.integer >= 1 & number.integer <= 22').describe(
          'The quantity of items shipped.',
        ),
        'tracking_number_validated?': type('boolean').describe(
          'Indicates whether the carrier validated the tracking number.',
        ),
        'last_updated_time?': DateTimeSchema.describe(
          'The date and time when the tracking information was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        ),
        'shipment_direction?': type("'FORWARD' | 'RETURN'").describe(
          'To denote whether the shipment is sent forward to the receiver or returned back.',
        ),
        'shipment_uploader?': type("'MERCHANT' | 'CONSUMER' | 'PARTNER'").describe(
          'To denote which party uploaded the shipment tracking info.',
        ),
        'account_id?': type('string')
          .and(/^[2-9A-HJ-NP-Z]{13}$/)
          .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
          .describe('Encrypted PayPal Account ID of the buyer or seller.'),
        'tracking_url?': type('string.url')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('Tracking Link of the shipment.'),
        'links?': LinkDescriptionListSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
