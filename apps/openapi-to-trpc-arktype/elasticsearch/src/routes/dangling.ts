import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DanglingIndicesListDanglingIndicesDanglingIndexSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesUuidSchema,
} from '../components'

const t = initTRPC.create()

export const danglingRouter = t.router({
  postDanglingIndexUuid: t.procedure
    .input(
      type({
        index_uuid: TypesUuidSchema,
        'accept_data_loss?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDanglingIndexUuid: t.procedure
    .input(
      type({
        index_uuid: TypesUuidSchema,
        'accept_data_loss?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDangling: t.procedure
    .output(
      type({
        dangling_indices: type(DanglingIndicesListDanglingIndicesDanglingIndexSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
