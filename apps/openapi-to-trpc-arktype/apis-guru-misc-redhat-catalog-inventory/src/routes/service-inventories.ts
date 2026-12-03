import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ServiceInventoriesCollectionSchema,
  ServiceInventorySchema,
  TagSchema,
  TagsCollectionSchema,
} from '../components'

const t = initTRPC.create()

export const serviceInventoriesRouter = t.router({
  getServiceInventories: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': type({}),
        'sort_by?': type({}),
      }),
    )
    .output(ServiceInventoriesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceInventoriesId: t.procedure
    .input(type({ id: type('string').and(/^\d+$/) }))
    .output(ServiceInventorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceInventoriesIdTag: t.procedure
    .input(type({ id: type('string').and(/^\d+$/), body: type(TagSchema).array() }))
    .output(type(TagSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceInventoriesIdTags: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': type({}),
        'sort_by?': type({}),
        id: type('string').and(/^\d+$/),
      }),
    )
    .output(TagsCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceInventoriesIdUntag: t.procedure
    .input(type({ id: type('string').and(/^\d+$/), body: type(TagSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
