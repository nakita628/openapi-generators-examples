import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDataAttributeRequestSchema,
  DataAttributeListSchema,
  DataAttributeSchema,
} from '../components'

const t = initTRPC.create()

export const dataAttributesRouter = t.router({
  getDataAttributes: t.procedure
    .input(type({ 'model?': "'contact' | 'company'", 'include_archived?': 'boolean' }))
    .output(DataAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataAttributes: t.procedure
    .input(CreateDataAttributeRequestSchema)
    .output(DataAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataAttributesDataAttributeId: t.procedure
    .input(
      type({
        data_attribute_id: 'number.integer',
        'archived?': type('boolean').describe('Whether the attribute is to be archived or not.'),
        'description?': type('string').describe(
          'The readable description you see in the UI for the attribute.',
        ),
        'messenger_writable?': type('boolean').describe(
          'Can this attribute be updated by the Messenger',
        ),
      }),
    )
    .output(DataAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
