import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateAnEntityParametersSchema, EntityListSchema, EntitySchema } from '../components'

const t = initTRPC.create()

export const entitiesRouter = t.router({
  getEntities: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('number.integer >= 0').describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      }),
    )
    .output(EntityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntities: t.procedure
    .input(CreateAnEntityParametersSchema)
    .output(EntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesEntityId: t.procedure
    .input(
      type({ entity_id: type('string').describe('The identifier of the Entity to retrieve.') }),
    )
    .output(EntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntitiesEntityIdSupplementalDocuments: t.procedure
    .input(
      type({
        entity_id: type('string').describe('The identifier of the Entity to retrieve.'),
        file_id: type('string').describe('The identifier of the File containing the document.'),
      }),
    )
    .output(EntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
