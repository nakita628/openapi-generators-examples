import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  NotificationOverrideWithCursorSchema,
  _401UnauthorizedResponse,
  _406NotAcceptableResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ownerId: Schema.String,
                    slackEnabled: Schema.Boolean,
                    emailEnabled: Schema.Boolean,
                    previewNotificationsEnabled: Schema.Boolean,
                    notificationsToSend: Schema.suspend(
                      () =>
                        Paths1notificationSettings1owners1OwnerIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
                    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emailEnabled: Schema.optionalKey(Schema.Boolean),
          previewNotificationsEnabled: Schema.optionalKey(Schema.Boolean),
          notificationsToSend: Schema.optionalKey(Schema.Literals(['none', 'failure', 'all'])),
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
                Schema.toStandardSchemaV1(Schema.Array(NotificationOverrideWithCursorSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serviceId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    serviceId: Schema.String,
                    previewNotificationsEnabled: Schema.suspend(
                      () =>
                        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
                    ),
                    notificationsToSend: Schema.suspend(
                      () =>
                        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
                    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          previewNotificationsEnabled: Schema.optionalKey(
            Schema.Literals(['default', 'false', 'true']),
          ),
          notificationsToSend: Schema.optionalKey(
            Schema.Literals(['default', 'none', 'failure', 'all']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
