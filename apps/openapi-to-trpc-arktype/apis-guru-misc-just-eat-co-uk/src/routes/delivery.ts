import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDeliveryPoolSchema,
  DeliveryRestaurantslistSchema,
  EstimatedDeliveryTimeSchema,
} from '../components'

const t = initTRPC.create()

export const deliveryRouter = t.router({
  getDeliveryEstimate: t.procedure
    .input(
      type({
        restaurantReference: 'string',
        'toLat?': 'string',
        'toLon?': 'string',
        'toPostcode?': 'string',
      }),
    )
    .output(EstimatedDeliveryTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeliveryPools: t.procedure
    .output(
      type({
        'delivery-pool-id?': type({
          'name?': type('string').describe(
            'The name of the pool, used by operations teams, in reports, etc.',
          ),
          'restaurants?': type('number[]').describe(
            'A list of Just Eat restaurant ids served by the delivery pool.',
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeliveryPools: t.procedure.input(CreateDeliveryPoolSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDeliveryPoolsDeliveryPoolId: t.procedure
    .input(type({ deliveryPoolId: 'string' }))
    .output(
      type({
        'name?': type('string').describe(
          'The name of the pool, used by operations teams, in reports, etc.',
        ),
        'restaurants?': type('number[]').describe(
          'A list of Just Eat restaurant ids served by the delivery pool.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolId: t.procedure
    .input(
      type({
        deliveryPoolId: 'string',
        name: type('string').describe(
          'The name of the pool, used by operations teams, in reports, etc.',
        ),
        'restaurants?': type('number[]').describe(
          'A list of Just Eat restaurant ids served by the delivery pool.',
        ),
      }),
    )
    .output(
      type({
        'name?': type('string').describe(
          'The name of the pool, used by operations teams, in reports, etc.',
        ),
        'restaurants?': type('number[]').describe(
          'A list of Just Eat restaurant ids served by the delivery pool.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeliveryPoolsDeliveryPoolId: t.procedure
    .input(type({ deliveryPoolId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeliveryPoolsDeliveryPoolId: t.procedure
    .input(
      type({
        deliveryPoolId: 'string',
        'name?': type('string').describe(
          'The name of the pool, used by operations teams, in reports, etc.',
        ),
        'restaurants?': type('number[]').describe(
          'A list of Just Eat restaurant ids served by the delivery pool.',
        ),
      }),
    )
    .output(
      type({
        'name?': type('string').describe(
          'The name of the pool, used by operations teams, in reports, etc.',
        ),
        'restaurants?': type('number[]').describe(
          'A list of Just Eat restaurant ids served by the delivery pool.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeliveryPoolsDeliveryPoolIdAvailabilityRelative: t.procedure
    .input(type({ deliveryPoolId: 'string' }))
    .output(type({ 'bestGuess?': type('string').describe('Your best estimation (hh:mm:ss)') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolIdAvailabilityRelative: t.procedure
    .input(
      type({
        deliveryPoolId: 'string',
        'bestGuess?': type('string').describe('Your best estimation (hh:mm:ss)'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolIdHours: t.procedure
    .input(
      type({
        deliveryPoolId: 'string',
        friday: type({
          'closed?': type('boolean').describe('true if the pool is closed for the day'),
          poolTimes: type(
            type({
              endTime: type('string').describe('pool end time for Friday (HH:mm)'),
              startTime: type('string').describe('pool start time for Friday (HH:mm)'),
            }),
          )
            .array()
            .describe('pool start and end times for the day'),
        }),
        monday: type({
          'closed?': type('boolean').describe('true if the pool is closed for the day'),
          poolTimes: type(
            type({
              endTime: type('string').describe('pool end time for Monday (HH:mm)'),
              startTime: type('string').describe('pool start time for Monday (HH:mm)'),
            }),
          )
            .array()
            .describe('pool start and end times for the day'),
        }),
        saturday: type({
          'closed?': type('boolean').describe('true if the pool is closed for the day'),
          poolTimes: type(
            type({
              endTime: type('string').describe('pool end time for Saturday (HH:mm)'),
              startTime: type('string').describe('pool start time for Saturday (HH:mm)'),
            }),
          )
            .array()
            .describe('pool start and end times for the day'),
        }),
        sunday: type({
          'closed?': type('boolean').describe('true if the pool is closed for the day'),
          poolTimes: type(
            type({
              endTime: type('string').describe('pool end time for Sunday (HH:mm)'),
              startTime: type('string').describe('pool start time for Sunday (HH:mm)'),
            }),
          )
            .array()
            .describe('pool start and end times for the day'),
        }),
        thursday: type({
          'closed?': type('boolean').describe('true if the pool is closed for the day'),
          poolTimes: type(
            type({
              endTime: type('string').describe('pool end time for Thursday (HH:mm)'),
              startTime: type('string').describe('pool start time for Thursday (HH:mm)'),
            }),
          )
            .array()
            .describe('pool start and end times for the day'),
        }),
        tuesday: type({
          'closed?': type('boolean').describe('true if the pool is closed for the day'),
          poolTimes: type(
            type({
              endTime: type('string').describe('pool end time for Tuesday (HH:mm)'),
              startTime: type('string').describe('pool start time for Tuesday (HH:mm)'),
            }),
          )
            .array()
            .describe('pool start and end times for the day'),
        }),
        wednesday: type({
          'closed?': type('boolean').describe('true if the pool is closed for the day'),
          poolTimes: type(
            type({
              endTime: type('string').describe('pool end time for Wednesday (HH:mm)'),
              startTime: type('string').describe('pool start time for Wednesday (HH:mm)'),
            }),
          )
            .array()
            .describe('pool start and end times for the day'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolIdRestaurants: t.procedure
    .input(type({ deliveryPoolId: 'string' }))
    .output(DeliveryRestaurantslistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeliveryPoolsDeliveryPoolIdRestaurants: t.procedure
    .input(
      type({
        deliveryPoolId: 'string',
        'restaurants?': type('number[]').describe(
          'A list of Just Eat restaurant ids served by the delivery pool.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
