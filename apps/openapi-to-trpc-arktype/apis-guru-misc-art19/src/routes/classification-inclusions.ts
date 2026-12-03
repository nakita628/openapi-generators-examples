import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClassificationInclusionSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const classificationInclusionsRouter = t.router({
  getClassificationInclusions: t.procedure
    .input(
      type({
        'ids[]?': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 100',
        'classification_id?': 'string.uuid',
        'classification_type?':
          "'AlternateFeedType' | 'Genre' | 'Industry' | 'Language' | 'MediaRating'",
        'classified_id?': 'string.uuid',
        'classified_type?': "'Series' | 'Season' | 'Episode'",
        'q?': 'string',
        'sort?': type("'classification_value' | 'created_at' | 'position'").array(),
      }),
    )
    .output(type({ 'data?': type(ClassificationInclusionSchema).array(), 'links?': LinksSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationInclusionsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': ClassificationInclusionSchema, 'links?': ResourceLinkSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
