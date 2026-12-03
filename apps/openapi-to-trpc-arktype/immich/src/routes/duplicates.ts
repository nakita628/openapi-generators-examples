import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BulkIdResponseDtoSchema,
  BulkIdsDtoSchema,
  DuplicateResolveDtoSchema,
  DuplicateResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const duplicatesRouter = t.router({
  getDuplicates: t.procedure.output(type(DuplicateResponseDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteDuplicates: t.procedure.input(BulkIdsDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDuplicatesResolve: t.procedure
    .input(DuplicateResolveDtoSchema)
    .output(type(BulkIdResponseDtoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDuplicatesId: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
