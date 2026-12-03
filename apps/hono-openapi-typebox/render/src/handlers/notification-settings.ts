import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotificationOverrideWithCursorSchema,
  _401UnauthorizedResponse,
  _406NotAcceptableResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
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

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification-settings/owners/:ownerId',
    describeRoute({
      summary: 'Retrieve notification settings',
      description:
        'Retrieve notification settings for the owner with the provided ID.\n\nNote that you provide an owner ID to this endpoint, not the ID for a particular resource.\n',
      operationId: 'retrieve-owner-notification-settings',
      tags: ['Notification Settings'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ownerId: Type.String(),
                    slackEnabled: Type.Boolean(),
                    emailEnabled: Type.Boolean(),
                    previewNotificationsEnabled: Type.Boolean(),
                    notificationsToSend:
                      Paths1notificationSettings1owners1OwnerIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
                  }),
                ),
              ),
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '406': _406NotAcceptableResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification-settings/owners/:ownerId',
    describeRoute({
      summary: 'Update notification settings',
      description: 'Update notification settings for the owner with the provided ID.\n',
      operationId: 'patch-owner-notification-settings',
      tags: ['Notification Settings'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1notification-settings~1owners~1{ownerId}/get/responses/200/content/application~1json/schema',
              },
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '406': _406NotAcceptableResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          emailEnabled: Type.Optional(Type.Boolean()),
          previewNotificationsEnabled: Type.Optional(Type.Boolean()),
          notificationsToSend: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('failure'), Type.Literal('all')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notification-settings/overrides',
    describeRoute({
      summary: 'List notification overrides',
      description:
        'List notification overrides matching the provided filters. If no filters are provided, returns all notification overrides for all workspaces the user belongs to.\n',
      operationId: 'list-notification-overrides',
      tags: ['Notification Settings'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(NotificationOverrideWithCursorSchema)),
              ),
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '406': _406NotAcceptableResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.Optional(Type.Array(Type.String())),
          serviceId: Type.Optional(Type.Array(Type.String())),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notification-settings/overrides/services/:serviceId',
    describeRoute({
      summary: 'Retrieve notification override',
      description:
        'Retrieve the notification override for the service with the provided ID.\n\nNote that you provide a service ID to this endpoint, not the ID for a particular override.\n',
      operationId: 'retrieve-service-notification-overrides',
      tags: ['Notification Settings'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    serviceId: Type.String(),
                    previewNotificationsEnabled:
                      Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
                    notificationsToSend:
                      Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
                  }),
                ),
              ),
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '406': _406NotAcceptableResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification-settings/overrides/services/:serviceId',
    describeRoute({
      summary: 'Update notification override',
      description: 'Update the notification override for the service with the provided ID.\n',
      operationId: 'patch-service-notification-overrides',
      tags: ['Notification Settings'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1notification-settings~1overrides~1services~1{serviceId}/get/responses/200/content/application~1json/schema',
              },
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '406': _406NotAcceptableResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          previewNotificationsEnabled: Type.Optional(
            Type.Union([Type.Literal('default'), Type.Literal('false'), Type.Literal('true')]),
          ),
          notificationsToSend: Type.Optional(
            Type.Union([
              Type.Literal('default'),
              Type.Literal('none'),
              Type.Literal('failure'),
              Type.Literal('all'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
