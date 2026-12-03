import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
