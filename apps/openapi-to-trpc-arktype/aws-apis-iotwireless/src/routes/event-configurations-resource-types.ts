import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetEventConfigurationByResourceTypesResponseSchema,
  LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
  LoRaWANJoinResourceTypeEventConfigurationSchema,
  SidewalkResourceTypeEventConfigurationSchema,
  UpdateEventConfigurationByResourceTypesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const eventConfigurationsResourceTypesRouter = t.router({
  getEventConfigurationsResourceTypes: t.procedure
    .output(GetEventConfigurationByResourceTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventConfigurationsResourceTypes: t.procedure
    .input(
      type({
        'DeviceRegistrationState?': type({
          'Sidewalk?': type(SidewalkResourceTypeEventConfigurationSchema).and(
            type('unknown').describe(
              'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
            ),
          ),
        }).describe(
          'Device registration state resource type event configuration object for enabling or disabling topic.',
        ),
        'Proximity?': type({
          'Sidewalk?': type(SidewalkResourceTypeEventConfigurationSchema).and(
            type('unknown').describe(
              'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
            ),
          ),
        }).describe(
          'Proximity resource type event configuration object for enabling or disabling topic.',
        ),
        'Join?': type({
          'LoRaWAN?': type(LoRaWANJoinResourceTypeEventConfigurationSchema).and(
            type('unknown').describe(
              'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
            ),
          ),
        }).describe(
          'Join resource type event configuration object for enabling or disabling topic.',
        ),
        'ConnectionStatus?': type({
          'LoRaWAN?': type(LoRaWANConnectionStatusResourceTypeEventConfigurationSchema).and(
            type('unknown').describe(
              'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
            ),
          ),
        }).describe(
          'Connection status resource type event configuration object for enabling or disabling topic.',
        ),
        'MessageDeliveryStatus?': type({
          'Sidewalk?': SidewalkResourceTypeEventConfigurationSchema,
        }).describe(
          'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
        ),
      }),
    )
    .output(UpdateEventConfigurationByResourceTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
