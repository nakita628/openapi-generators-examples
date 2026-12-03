import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DataAttributeOptionsSchema, DataAttributeSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const dataAttributesUpdateRouter = t.router({
  postDataAttributesUpdate: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Unique identifier for the data attribute.'),
        name: type('string').describe('Name of the data attribute.'),
        'description?': type('string').describe('Description of the data attribute.'),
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
