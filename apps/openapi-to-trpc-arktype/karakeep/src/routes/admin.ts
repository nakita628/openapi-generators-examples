import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const adminRouter = t.router({
  putAdminUsersUserId: t.procedure
    .input(
      type({
        userId: type('string').describe('The ID of the user to update.'),
        'role?': "'user' | 'admin'",
        'bookmarkQuota?': 'number.integer >= 0 | null',
        'storageQuota?': 'number.integer >= 0 | null',
        'browserCrawlingEnabled?': 'boolean | null',
      }),
    )
    .output(type({ success: type('boolean').describe('Whether the update was successful.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminJobsTriggerRecrawl: t.procedure
    .input(
      type({
        'crawlStatus?': type("'success' | 'failure' | 'pending' | 'all'").describe(
          "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
        ),
        'runInference?': type('boolean').describe('Whether to run AI inference after crawling.'),
        'modifiedWithinSeconds?': type('number.integer > 0').describe(
          'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
        ),
      }),
    )
    .output(
      type({ success: type('boolean').describe('Whether the job was triggered successfully.') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminJobsTriggerReindex: t.procedure
    .input(
      type({
        'modifiedWithinSeconds?': type('number.integer > 0').describe(
          'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
        ),
      }),
    )
    .output(
      type({ success: type('boolean').describe('Whether the job was triggered successfully.') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminJobsTriggerInference: t.procedure
    .input(
      type({
        type: type("'tag' | 'summarize'").describe(
          "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
        ),
        'status?': type("'success' | 'failure' | 'pending' | 'all'").describe(
          "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
        ),
        'modifiedWithinSeconds?': type('number.integer > 0').describe(
          'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
        ),
      }),
    )
    .output(
      type({ success: type('boolean').describe('Whether the job was triggered successfully.') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
