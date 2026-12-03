import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResourceIdSchema, SelfLinkSchema, ServerTimestampSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': 'string',
        'q?': 'string',
        'sort?': 'string[]',
      }),
    )
    .output(type(TagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(TagSchema)
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTag: t.procedure
    .input(type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTag: t.procedure
    .input(type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTagsTag: t.procedure
    .input(
      type({
        tag: type('string').and(/^[@~\-\.\w\s]+$/),
        '_links?': type(type(SelfLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'createdTime?': ServerTimestampSchema.describe("The tag's created time."),
        'id?': ResourceIdSchema.describe("The tag's identifier string."),
        name: type('string')
          .and(/^[@~\-\.\w\s]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The tag is unique name, which is case-insensitive.'),
        'updatedTime?': ServerTimestampSchema.describe("The tag's updated time."),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsTagCustomers: t.procedure
    .input(
      type({
        tag: type('string').and(/^[@~\-\.\w\s]+$/),
        customerIds: type('string[]')
          .and(type('1 <= unknown[] <= 1000'))
          .describe('The list of customer IDs.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagCustomers: t.procedure
    .input(
      type({
        tag: type('string').and(/^[@~\-\.\w\s]+$/),
        customerIds: type('string[]')
          .and(type('1 <= unknown[] <= 1000'))
          .describe('The list of customer IDs.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsTagCustomersCustomerId: t.procedure
    .input(
      type({
        tag: type('string').and(/^[@~\-\.\w\s]+$/),
        customerId: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagCustomersCustomerId: t.procedure
    .input(
      type({
        tag: type('string').and(/^[@~\-\.\w\s]+$/),
        customerId: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
