import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NotificationOverrideWithCursorSchema } from '../components'

const t = initTRPC.create()

export const notificationSettingsRouter = t.router({
  getNotificationSettingsOwnersOwnerId: t.procedure
    .input(type({ ownerId: 'string' }))
    .output(
      type({
        ownerId: 'string',
        slackEnabled: 'boolean',
        emailEnabled: 'boolean',
        previewNotificationsEnabled: 'boolean',
        notificationsToSend:
          Paths1notificationSettings1owners1OwnerIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationSettingsOwnersOwnerId: t.procedure
    .input(
      type({
        ownerId: 'string',
        'emailEnabled?': 'boolean',
        'previewNotificationsEnabled?': 'boolean',
        'notificationsToSend?': "'none' | 'failure' | 'all'",
      }),
    )
    .output(Paths1notificationSettings1owners1OwnerIdGetResponses200ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationSettingsOverrides: t.procedure
    .input(
      type({
        'ownerId?': 'string[]',
        'serviceId?': 'string[]',
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
      }),
    )
    .output(type(NotificationOverrideWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationSettingsOverridesServicesServiceId: t.procedure
    .input(type({ serviceId: 'string' }))
    .output(
      type({
        serviceId: 'string',
        previewNotificationsEnabled:
          Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
        notificationsToSend:
          Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationSettingsOverridesServicesServiceId: t.procedure
    .input(
      type({
        serviceId: 'string',
        'previewNotificationsEnabled?': "'default' | 'false' | 'true'",
        'notificationsToSend?': "'default' | 'none' | 'failure' | 'all'",
      }),
    )
    .output(
      Paths1notificationSettings1overrides1services1ServiceIdGetResponses200ContentApplication1jsonSchema,
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
