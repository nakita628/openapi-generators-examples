import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionCreationSchema,
  CollectionPrivacySchema,
  CollectionSchema,
  ScoreDetailsSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
    .input(
      type({
        'parent?': 'string',
        'sort?': "'creationDate' | 'title'",
        'direction?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'next?': 'string',
        'previous?': 'string',
      }),
    )
    .output(type(CollectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollections: t.procedure
    .input(CollectionCreationSchema)
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollection: t.procedure
    .input(type({ collection: 'string', 'sharingKey?': 'string' }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollection: t.procedure
    .input(
      type({
        collection: 'string',
        'privacy?': CollectionPrivacySchema,
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The title of the collection'),
      }),
    )
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollection: t.procedure.input(type({ collection: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionScores: t.procedure
    .input(
      type({
        collection: 'string',
        'sharingKey?': 'string',
        'sort?': "'creationDate' | 'modificationDate' | 'title'",
        'direction?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'next?': 'string',
        'previous?': 'string',
      }),
    )
    .output(type(ScoreDetailsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionScoresScore: t.procedure
    .input(type({ collection: 'string', score: 'string', 'sharingKey?': 'string' }))
    .output(ScoreDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionScoresScore: t.procedure
    .input(type({ collection: 'string', score: 'string', 'sharingKey?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionUntrash: t.procedure
    .input(type({ collection: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
