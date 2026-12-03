import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  NextPageSchema,
  OooEntryBaseSchema,
  OooEntryCreateRequestSchema,
  OooEntryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const oooEntriesRouter = t.router({
  getOooEntriesOooEntryGid: t.procedure
    .input(
      type({
        ooo_entry_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'created_by' | 'created_by.name' | 'end_date' | 'start_date' | 'user' | 'user.name'",
        ).array(),
      }),
    )
    .output(type({ 'data?': OooEntryResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOooEntriesOooEntryGid: t.procedure
    .input(
      type({
        ooo_entry_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'created_by' | 'created_by.name' | 'end_date' | 'start_date' | 'user' | 'user.name'",
        ).array(),
        'data?': OooEntryBaseSchema,
      }),
    )
    .output(type({ 'data?': OooEntryResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOooEntriesOooEntryGid: t.procedure
    .input(type({ ooo_entry_gid: 'string', 'opt_pretty?': 'boolean' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOooEntries: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        user: 'string',
        workspace: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'opt_fields?': type(
          "'created_by' | 'created_by.name' | 'end_date' | 'offset' | 'path' | 'start_date' | 'uri' | 'user' | 'user.name'",
        ).array(),
      }),
    )
    .output(type({ 'data?': type(OooEntryResponseSchema).array(), 'next_page?': NextPageSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOooEntries: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'created_by' | 'created_by.name' | 'end_date' | 'start_date' | 'user' | 'user.name'",
        ).array(),
        'data?': type(OooEntryCreateRequestSchema).and(
          type({
            user: 'unknown',
            workspace: 'unknown',
            start_date: 'unknown',
            end_date: 'unknown',
          }),
        ),
      }),
    )
    .output(type({ 'data?': OooEntryResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
