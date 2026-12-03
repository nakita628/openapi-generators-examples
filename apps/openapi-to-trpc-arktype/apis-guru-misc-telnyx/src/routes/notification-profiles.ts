import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NotificationProfileSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const notificationProfilesRouter = t.router({
  getNotificationProfiles: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'data?': type(NotificationProfileSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationProfiles: t.procedure
    .input(NotificationProfileSchema)
    .output(type({ 'data?': NotificationProfileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationProfilesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': NotificationProfileSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationProfilesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': NotificationProfileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationProfilesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ISO 8601 formatted date indicating when the resource was created.'),
        'name?': type('string').describe('A human readable name.'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
      }),
    )
    .output(type({ 'data?': NotificationProfileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
