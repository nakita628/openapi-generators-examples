import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ContactStatusSchema, ListContactsResponseSchema } from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  postContacts: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        endTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('End time of a contact in UTC.'),
        'groundStation?': type('string')
          .and(/^[ a-zA-Z0-9-._:=]{4,256}$/)
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Name of a ground station.'),
        'missionProfileArn?': type('string').describe('ARN of a mission profile.'),
        'satelliteArn?': type('string').describe('ARN of a satellite.'),
        startTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Start time of a contact in UTC.'),
        statusList: type(type(ContactStatusSchema).array())
          .and(type('0 <= unknown[] <= 500'))
          .describe('Status of a contact reservation.'),
      }),
    )
    .output(ListContactsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
