import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DataAttributeDataTypeSchema,
  DataAttributeOptionsSchema,
  DataAttributeSchema,
  PolicySchema,
} from '../components'

const t = initTRPC.create()

export const dataAttributesCreateRouter = t.router({
  postDataAttributesCreate: t.procedure
    .input(
      type({
        name: type('string').describe('Name of the data attribute.'),
        'description?': type('string').describe('Description of the data attribute.'),
        dataType: DataAttributeDataTypeSchema,
        'options?': DataAttributeOptionsSchema,
        'pinned?': type('boolean').describe(
          'Whether the data attribute is pinned to the top of document.',
        ),
      }),
    )
    .output(type({ 'data?': DataAttributeSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
