import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArtifactSearchResultsSchema,
  ArtifactTypeSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchArtifacts: t.procedure
    .input(
      type({
        'name?': 'string',
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'order?': SortOrderSchema,
        'orderby?': SortBySchema,
        'labels?': 'string[]',
        'properties?': 'string[]',
        'description?': 'string',
        'group?': 'string',
        'globalId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'contentId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ArtifactSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchArtifacts: t.procedure
    .input(
      type({
        'canonical?': 'boolean',
        'artifactType?': ArtifactTypeSchema,
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'order?': "'asc' | 'desc'",
        'orderby?': "'name' | 'createdOn'",
      }),
    )
    .output(ArtifactSearchResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
