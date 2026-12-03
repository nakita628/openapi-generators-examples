import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClassificationSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const classificationsRouter = t.router({
  getClassifications: t.procedure
    .input(
      type({
        'ids[]?': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 100',
        'type?': "'AlternateFeedType' | 'Genre' | 'Industry' | 'Language' | 'MediaRating'",
        'q?': 'string',
        'is_country?': 'string',
        'sort?': type("'created_at' | 'updated_at' | 'value'").array(),
      }),
    )
    .output(type({ 'data?': type(ClassificationSchema).array(), 'links?': LinksSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': ClassificationSchema, 'links?': ResourceLinkSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
