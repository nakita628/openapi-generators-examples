import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ShieldListContentRequestSchema,
  ShieldListSchema,
  ShieldListsCreateSchema,
  ShieldListsSchema,
} from '../components'

const t = initTRPC.create()

export const shieldListsRouter = t.router({
  getShieldLists: t.procedure.output(ShieldListsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postShieldLists: t.procedure
    .input(ShieldListsCreateSchema)
    .output(ShieldListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldListsShieldListId: t.procedure
    .input(type({ shield_list_id: 'string' }))
    .output(ShieldListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShieldListsShieldListId: t.procedure
    .input(
      type({
        shield_list_id: 'string',
        name: type('string').describe('The name of the shield list.'),
        'description?': type('string').describe('Optional description of Shield List.'),
        content: type(ShieldListContentRequestSchema).and(
          type('unknown').describe(
            'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
          ),
        ),
      }),
    )
    .output(ShieldListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShieldListsShieldListId: t.procedure
    .input(type({ shield_list_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
