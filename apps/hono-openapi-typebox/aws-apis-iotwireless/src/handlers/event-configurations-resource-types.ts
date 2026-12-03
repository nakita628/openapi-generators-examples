import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(
                toStandardSchemaV1(GetEventConfigurationByResourceTypesResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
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
    '/event-configurations-resource-types',
    describeRoute({
      operationId: 'UpdateEventConfigurationByResourceTypes',
      description: 'Update the event configuration based on resource types.',
      responses: {
        '204': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(UpdateEventConfigurationByResourceTypesResponseSchema),
              ),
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
                    SidewalkResourceTypeEventConfigurationSchema,
                    Type.Any({
                      description:
                        'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Device registration state resource type event configuration object for enabling or disabling topic.',
              },
            ),
          ),
          Proximity: Type.Optional(
            Type.Object(
              {
                Sidewalk: Type.Optional(
                  Type.Intersect([
                    SidewalkResourceTypeEventConfigurationSchema,
                    Type.Any({
                      description:
                        'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Proximity resource type event configuration object for enabling or disabling topic.',
              },
            ),
          ),
          Join: Type.Optional(
            Type.Object(
              {
                LoRaWAN: Type.Optional(
                  Type.Intersect([
                    LoRaWANJoinResourceTypeEventConfigurationSchema,
                    Type.Any({
                      description:
                        'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Join resource type event configuration object for enabling or disabling topic.',
              },
            ),
          ),
          ConnectionStatus: Type.Optional(
            Type.Object(
              {
                LoRaWAN: Type.Optional(
                  Type.Intersect([
                    LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
                    Type.Any({
                      description:
                        'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Connection status resource type event configuration object for enabling or disabling topic.',
              },
            ),
          ),
          MessageDeliveryStatus: Type.Optional(
            Type.Object(
              { Sidewalk: Type.Optional(SidewalkResourceTypeEventConfigurationSchema) },
              {
                description:
                  'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
