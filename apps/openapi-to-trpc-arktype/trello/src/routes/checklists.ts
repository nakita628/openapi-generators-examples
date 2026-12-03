import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PosStringOrNumberSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const checklistsRouter = t.router({
  postChecklists: t.procedure
    .input(
      type({
        idCard: TrelloIDSchema,
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'pos?': PosStringOrNumberSchema,
        'idChecklistSource?': TrelloIDSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsId: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'cards?': "'all' | 'closed' | 'none' | 'open' | 'visible'",
        'checkItems?': "'all' | 'none'",
        'checkItem_fields?':
          "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
        'fields?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsId: t.procedure
    .input(type({ id: TrelloIDSchema, 'name?': 'string', 'pos?': PosStringOrNumberSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecklistsId: t.procedure.input(type({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChecklistsIdField: t.procedure
    .input(type({ id: TrelloIDSchema, field: "'name' | 'pos'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdField: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        field: "'name' | 'pos'",
        value: type(PosStringOrNumberSchema).or(TrelloIDSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdBoard: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': "'all' | 'name'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdCards: t.procedure.input(type({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChecklistsIdCheckItems: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'filter?': "'all' | 'none'",
        'fields?':
          "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChecklistsIdCheckItems: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'pos?': PosStringOrNumberSchema,
        'checked?': 'boolean',
        'due?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'dueReminder?': 'number | null',
        'idMember?': TrelloIDSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdCheckItemsIdCheckItem: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        'fields?':
          "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecklistsIdCheckItemsIdCheckItem: t.procedure
    .input(type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
