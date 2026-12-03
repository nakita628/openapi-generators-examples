import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateOrUpdateTagRequestSchema,
  TagBasicSchema,
  TagCompanyRequestSchema,
  TagCreateResponseSchema,
  TagListSchema,
  TagMultipleUsersRequestSchema,
  UntagCompanyRequestSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      type({
        'id?': 'string',
        'taggable_type?': "'user' | 'company'",
        'taggable_id?': 'string',
        'user_id?': 'string',
        'email?': 'string',
        'company_id?': 'string',
        'name?': 'string',
      }),
    )
    .output(type(TagListSchema).or(TagBasicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(
      type(
        type(type(CreateOrUpdateTagRequestSchema).or(TagCompanyRequestSchema)).or(
          UntagCompanyRequestSchema,
        ),
      ).or(TagMultipleUsersRequestSchema),
    )
    .output(TagCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTagId: t.procedure
    .input(type({ tag_id: 'string' }))
    .output(TagBasicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagId: t.procedure.input(type({ tag_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
