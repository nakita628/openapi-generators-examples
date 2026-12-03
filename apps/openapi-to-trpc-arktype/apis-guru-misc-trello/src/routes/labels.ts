import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const labelsRouter = t.router({
  postLabels: t.procedure
    .input(
      type({
        key: 'string',
        token: 'string',
        'color?': type('string').describe('A valid label color or null'),
        'idBoard?': type('string').describe('An id'),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsIdLabel: t.procedure
    .input(type({ idLabel: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsIdLabel: t.procedure
    .input(
      type({
        idLabel: 'string',
        key: 'string',
        token: 'string',
        'color?': type('string').describe('A valid label color or null'),
        'idBoard?': type('string').describe('An id'),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsIdLabel: t.procedure
    .input(type({ idLabel: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsIdLabelBoard: t.procedure
    .input(type({ idLabel: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsIdLabelBoardField: t.procedure
    .input(type({ idLabel: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsIdLabelColor: t.procedure
    .input(
      type({
        idLabel: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('A valid label color or null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsIdLabelName: t.procedure
    .input(
      type({
        idLabel: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
