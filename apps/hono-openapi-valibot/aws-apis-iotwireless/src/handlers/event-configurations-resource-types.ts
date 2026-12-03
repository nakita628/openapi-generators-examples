import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          DeviceRegistrationState: v.pipe(
            v.partial(
              v.object({
                Sidewalk: v.intersect([
                  SidewalkResourceTypeEventConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Device registration state resource type event configuration object for enabling or disabling topic.',
            ),
          ),
          Proximity: v.pipe(
            v.partial(
              v.object({
                Sidewalk: v.intersect([
                  SidewalkResourceTypeEventConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Proximity resource type event configuration object for enabling or disabling topic.',
            ),
          ),
          Join: v.pipe(
            v.partial(
              v.object({
                LoRaWAN: v.intersect([
                  LoRaWANJoinResourceTypeEventConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Join resource type event configuration object for enabling or disabling topic.',
            ),
          ),
          ConnectionStatus: v.pipe(
            v.partial(
              v.object({
                LoRaWAN: v.intersect([
                  LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Connection status resource type event configuration object for enabling or disabling topic.',
            ),
          ),
          MessageDeliveryStatus: v.pipe(
            v.partial(v.object({ Sidewalk: SidewalkResourceTypeEventConfigurationSchema })),
            v.description(
              'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
