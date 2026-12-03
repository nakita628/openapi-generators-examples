import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  GetEventConfigurationByResourceTypesResponseSchema,
  UpdateEventConfigurationByResourceTypesResponseSchema,
  SidewalkResourceTypeEventConfigurationSchema,
  LoRaWANJoinResourceTypeEventConfigurationSchema,
  LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
} from '../components'

export const eventConfigurationsResourceTypesHandler = new Hono()
  .get(
    '/event-configurations-resource-types',
    describeRoute({
      operationId: 'GetEventConfigurationByResourceTypes',
      description: 'Get the event configuration based on resource types.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetEventConfigurationByResourceTypesResponseSchema),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/event-configurations-resource-types',
    describeRoute({
      operationId: 'UpdateEventConfigurationByResourceTypes',
      description: 'Update the event configuration based on resource types.',
      responses: {
        '204': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(UpdateEventConfigurationByResourceTypesResponseSchema),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        DeviceRegistrationState: z
          .object({
            Sidewalk: z
              .intersection(
                SidewalkResourceTypeEventConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Device registration state resource type event configuration object for enabling or disabling topic.',
          })
          .exactOptional(),
        Proximity: z
          .object({
            Sidewalk: z
              .intersection(
                SidewalkResourceTypeEventConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Proximity resource type event configuration object for enabling or disabling topic.',
          })
          .exactOptional(),
        Join: z
          .object({
            LoRaWAN: z
              .intersection(
                LoRaWANJoinResourceTypeEventConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Join resource type event configuration object for enabling or disabling topic.',
          })
          .exactOptional(),
        ConnectionStatus: z
          .object({
            LoRaWAN: z
              .intersection(
                LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Connection status resource type event configuration object for enabling or disabling topic.',
          })
          .exactOptional(),
        MessageDeliveryStatus: z
          .object({ Sidewalk: SidewalkResourceTypeEventConfigurationSchema.exactOptional() })
          .meta({
            description:
              'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
