import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CategoryAugmentationSchema,
  CategoryInfoOptionsSchema,
  CategoryInfoSchema,
  CategoryMetricsSchema,
  CategorySubscriptionInfoSchema,
  KeywordMatchingTypeSchema,
} from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategoriesImages: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCategoriesTeamId: t.procedure
    .input(type({ teamId: 'string' }))
    .output(type(CategoryInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesTeamId: t.procedure
    .input(
      type({
        teamId: 'string',
        'augmentations?': type(type(CategoryAugmentationSchema).array()).or('null'),
        'color?': 'string | null',
        'id?': 'string | null',
        'imageName?': 'string | null',
        'isDefault?': 'boolean',
        'keywordMatching?': KeywordMatchingTypeSchema,
        'keywords?': 'string[] | null',
        'lastMatch?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'name?': 'string | null',
        'options?': CategoryInfoOptionsSchema,
        'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CategoryInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdMetrics: t.procedure
    .input(type({ teamId: 'string' }))
    .output(type(CategoryMetricsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdCategoryId: t.procedure
    .input(type({ teamId: 'string', categoryId: 'string' }))
    .output(CategoryInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCategoriesTeamIdCategoryId: t.procedure
    .input(
      type({
        teamId: 'string',
        categoryId: 'string',
        'augmentations?': type(type(CategoryAugmentationSchema).array()).or('null'),
        'color?': 'string | null',
        'id?': 'string | null',
        'imageName?': 'string | null',
        'isDefault?': 'boolean',
        'keywordMatching?': KeywordMatchingTypeSchema,
        'keywords?': 'string[] | null',
        'lastMatch?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'name?': 'string | null',
        'options?': CategoryInfoOptionsSchema,
        'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CategoryInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCategoriesTeamIdCategoryId: t.procedure
    .input(type({ teamId: 'string', categoryId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdCategoryIdMetrics: t.procedure
    .input(type({ teamId: 'string', categoryId: 'string' }))
    .output(CategoryMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesTeamIdCategoryIdSubscriptions: t.procedure
    .input(type({ teamId: 'string', categoryId: 'string' }))
    .output(type(CategorySubscriptionInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesTeamIdCategoryIdSubscriptions: t.procedure
    .input(
      type({
        teamId: 'string',
        categoryId: 'string',
        body: type(CategorySubscriptionInfoSchema).array(),
      }),
    )
    .output(type(CategorySubscriptionInfoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
