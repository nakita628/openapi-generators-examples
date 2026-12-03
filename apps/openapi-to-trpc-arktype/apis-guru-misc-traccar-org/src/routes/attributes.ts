import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AttributeSchema } from '../components'

const t = initTRPC.create()

export const attributesRouter = t.router({
  getAttributesComputed: t.procedure
    .input(
      type({
        'all?': 'boolean',
        'userId?': 'number.integer',
        'deviceId?': 'number.integer',
        'groupId?': 'number.integer',
        'refresh?': 'boolean',
      }),
    )
    .output(type(AttributeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesComputed: t.procedure
    .input(AttributeSchema)
    .output(AttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAttributesComputedId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'attribute?': 'string',
        'description?': 'string',
        'expression?': 'string',
        'type?': type('string').describe('String|Number|Boolean'),
      }),
    )
    .output(AttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttributesComputedId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
