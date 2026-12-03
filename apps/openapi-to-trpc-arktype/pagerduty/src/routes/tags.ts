import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EntityReferenceSchema, PaginationSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        'query?': 'string',
      }),
    )
    .output(type(PaginationSchema).and(type({ tags: type(TagSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(type({ tag: TagSchema }))
    .output(type({ tag: TagSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ tag: TagSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTagsIdEntityType: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        id: 'string',
        entity_type: "'users' | 'teams' | 'escalation_policies'",
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({
          'users?': type(EntityReferenceSchema).array(),
          'teams?': type(EntityReferenceSchema).array(),
          'escalation_policies?': type(EntityReferenceSchema).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
