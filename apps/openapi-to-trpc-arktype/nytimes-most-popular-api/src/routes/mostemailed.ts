import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArticleWithCountTypeSchema } from '../components'

const t = initTRPC.create()

export const mostemailedRouter = t.router({
  getMostemailedSectionTimePeriodJson: t.procedure
    .input(
      type({
        section: type.enumerated(
          'Arts',
          'Automobiles',
          'Blogs',
          'Books',
          'Business Day',
          'Education',
          'Fashion & Style',
          'Food',
          'Health',
          'Job Market',
          'Magazine',
          'membercenter',
          'Movies',
          'Multimedia',
          'N.Y.%20%2F%20Region',
          'NYT Now',
          'Obituaries',
          'Open',
          'Opinion',
          'Public Editor',
          'Real Estate',
          'Science',
          'Sports',
          'Style',
          'Sunday Review',
          'T Magazine',
          'Technology',
          'The Upshot',
          'Theater',
          'Times Insider',
          'Today’s Paper',
          'Travel',
          'U.S.',
          'World',
          'Your Money',
          'all-sections',
        ),
        'time-period': "'1' | '7' | '30'",
      }),
    )
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type(ArticleWithCountTypeSchema).array(),
        'status?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
