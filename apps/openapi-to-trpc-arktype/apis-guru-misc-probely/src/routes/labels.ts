import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IdSchema,
  LabelSchema,
  NameSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

const t = initTRPC.create()

export const labelsRouter = t.router({
  getLabels: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'length?': 'number.integer',
        'ordering?': 'string',
        'search?': 'string',
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(LabelSchema).array().describe('label objects.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLabels: t.procedure
    .input(LabelSchema)
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsId: t.procedure
    .input(type({ id: IdSchema }))
    .output(LabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsId: t.procedure
    .input(type({ id: IdSchema, 'name?': NameSchema }))
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsId: t.procedure.input(type({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchLabelsId: t.procedure
    .input(type({ id: IdSchema, 'name?': NameSchema }))
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
