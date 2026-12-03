import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeBundleResultSchema,
  ExportBundleResultSchema,
  ListBundlesResultSchema,
} from '../components'

const t = initTRPC.create()

export const bundlesRouter = t.router({
  getBundlesBundleId: t.procedure
    .input(type({ bundleId: type('string').describe(' Unique bundle identifier. ') }))
    .output(DescribeBundleResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBundlesBundleId: t.procedure
    .input(
      type({
        bundleId: type('string').describe(' Unique bundle identifier. '),
        'projectId?': type('string').describe(' Unique project identifier. '),
        'platform?': type(
          "'OSX' | 'WINDOWS' | 'LINUX' | 'OBJC' | 'SWIFT' | 'ANDROID' | 'JAVASCRIPT'",
        ).describe(' Developer desktop or target mobile app or website platform. '),
      }),
    )
    .output(ExportBundleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBundles: t.procedure
    .input(
      type({
        'maxResults?': type('number.integer').describe(
          ' Maximum number of records to list in a single response. ',
        ),
        'nextToken?': type('string').describe(
          ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
        ),
      }),
    )
    .output(ListBundlesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
