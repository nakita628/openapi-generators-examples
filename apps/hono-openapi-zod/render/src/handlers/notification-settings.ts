import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  ownerId: z.string(),
                  slackEnabled: z.boolean(),
                  emailEnabled: z.boolean(),
                  previewNotificationsEnabled: z.boolean(),
                  notificationsToSend: z.lazy(
                    () =>
                      Paths1notificationSettings1owners1OwnerIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
                  ),
                }),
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
    validator('param', z.object({ ownerId: z.string() })),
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
    validator('param', z.object({ ownerId: z.string() })),
    validator(
      'json',
      z.object({
        emailEnabled: z.boolean().exactOptional(),
        previewNotificationsEnabled: z.boolean().exactOptional(),
        notificationsToSend: z.enum(['none', 'failure', 'all']).exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.array(NotificationOverrideWithCursorSchema)) },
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
      z.object({
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serviceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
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
                z.object({
                  serviceId: z.string(),
                  previewNotificationsEnabled: z.lazy(
                    () =>
                      Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
                  ),
                  notificationsToSend: z.lazy(
                    () =>
                      Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
                  ),
                }),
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
    validator('param', z.object({ serviceId: z.string() })),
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
    validator('param', z.object({ serviceId: z.string() })),
    validator(
      'json',
      z.object({
        previewNotificationsEnabled: z.enum(['default', 'false', 'true']).exactOptional(),
        notificationsToSend: z.enum(['default', 'none', 'failure', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
