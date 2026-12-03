import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ConflictExceptionSchema,
  AccessDeniedExceptionSchema,
  GetResourceEventConfigurationResponseSchema,
  UpdateResourceEventConfigurationResponseSchema,
  SidewalkEventNotificationConfigurationsSchema,
  EventNotificationTopicStatusSchema,
  LoRaWANJoinEventNotificationConfigurationsSchema,
  LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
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

export const eventConfigurationsHandler = new Hono()
  .get(
    '/event-configurations/:Identifier#identifierType',
    describeRoute({
      operationId: 'GetResourceEventConfiguration',
      description: 'Get the event configuration for a particular resource identifier.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetResourceEventConfigurationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ Identifier: Type.String({ maxLength: 256 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          identifierType: Type.Union([
            Type.Literal('PartnerAccountId'),
            Type.Literal('DevEui'),
            Type.Literal('GatewayEui'),
            Type.Literal('WirelessDeviceId'),
            Type.Literal('WirelessGatewayId'),
          ]),
          partnerType: Type.Optional(Type.Literal('Sidewalk')),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/event-configurations/:Identifier#identifierType',
    describeRoute({
      operationId: 'UpdateResourceEventConfiguration',
      description: 'Update the event configuration for a particular resource identifier.',
      responses: {
        '204': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateResourceEventConfigurationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ Identifier: Type.String({ maxLength: 256 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          identifierType: Type.Union([
            Type.Literal('PartnerAccountId'),
            Type.Literal('DevEui'),
            Type.Literal('GatewayEui'),
            Type.Literal('WirelessDeviceId'),
            Type.Literal('WirelessGatewayId'),
          ]),
          partnerType: Type.Optional(Type.Literal('Sidewalk')),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DeviceRegistrationState: Type.Optional(
            Type.Object(
              {
                Sidewalk: Type.Optional(
                  Type.Intersect([
                    SidewalkEventNotificationConfigurationsSchema,
                    Type.Any({
                      description:
                        'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
                    }),
                  ]),
                ),
                WirelessDeviceIdEventTopic: Type.Optional(
                  Type.Intersect([
                    EventNotificationTopicStatusSchema,
                    Type.Any({
                      description:
                        'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Device registration state event configuration object for enabling and disabling relevant topics.',
              },
            ),
          ),
          Proximity: Type.Optional(
            Type.Object(
              {
                Sidewalk: Type.Optional(
                  Type.Intersect([
                    SidewalkEventNotificationConfigurationsSchema,
                    Type.Any({
                      description:
                        'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
                    }),
                  ]),
                ),
                WirelessDeviceIdEventTopic: Type.Optional(
                  Type.Intersect([
                    EventNotificationTopicStatusSchema,
                    Type.Any({
                      description:
                        'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Proximity event configuration object for enabling and disabling relevant topics.',
              },
            ),
          ),
          Join: Type.Optional(
            Type.Object(
              {
                LoRaWAN: Type.Optional(
                  Type.Intersect([
                    LoRaWANJoinEventNotificationConfigurationsSchema,
                    Type.Any({
                      description:
                        'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
                    }),
                  ]),
                ),
                WirelessDeviceIdEventTopic: Type.Optional(
                  Type.Intersect([
                    EventNotificationTopicStatusSchema,
                    Type.Any({
                      description:
                        'Denotes whether the wireless device ID join event topic is enabled or disabled.',
                    }),
                  ]),
                ),
              },
              { description: 'Join event configuration object for enabling or disabling topic.' },
            ),
          ),
          ConnectionStatus: Type.Optional(
            Type.Object(
              {
                LoRaWAN: Type.Optional(
                  Type.Intersect([
                    LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
                    Type.Any({
                      description:
                        'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
                    }),
                  ]),
                ),
                WirelessGatewayIdEventTopic: Type.Optional(
                  Type.Intersect([
                    EventNotificationTopicStatusSchema,
                    Type.Any({
                      description:
                        'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Connection status event configuration object for enabling or disabling topic.',
              },
            ),
          ),
          MessageDeliveryStatus: Type.Optional(
            Type.Object(
              {
                Sidewalk: Type.Optional(SidewalkEventNotificationConfigurationsSchema),
                WirelessDeviceIdEventTopic: Type.Optional(
                  Type.Intersect([
                    EventNotificationTopicStatusSchema,
                    Type.Any({
                      description:
                        'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Message delivery status event configuration object for enabling and disabling relevant topics.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
