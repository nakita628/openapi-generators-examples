import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LabelResponseSchema,
  LabelsResponseSchema,
  NotificationEndpointSchema,
  NotificationEndpointsSchema,
  PostNotificationEndpointSchema,
} from '../components'

const t = initTRPC.create()

export const notificationEndpointsRouter = t.router({
  getNotificationEndpoints: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        orgID: 'string',
      }),
    )
    .output(NotificationEndpointsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationEndpoints: t.procedure
    .input(PostNotificationEndpointSchema)
    .output(NotificationEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationEndpointsEndpointID: t.procedure
    .input(type({ endpointID: 'string' }))
    .output(NotificationEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationEndpointsEndpointID: t.procedure
    .input(type({ endpointID: 'string', body: NotificationEndpointSchema }))
    .output(NotificationEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationEndpointsEndpointID: t.procedure
    .input(type({ endpointID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationEndpointsEndpointID: t.procedure
    .input(
      type({
        endpointID: 'string',
        'description?': 'string',
        'name?': 'string',
        'status?': "'active' | 'inactive'",
      }),
    )
    .output(NotificationEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationEndpointsEndpointIDLabels: t.procedure
    .input(type({ endpointID: 'string' }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationEndpointsEndpointIDLabels: t.procedure
    .input(type({ endpointID: 'string', 'labelID?': 'string' }))
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationEndpointsEndpointIDLabelsLabelID: t.procedure
    .input(type({ endpointID: 'string', labelID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
