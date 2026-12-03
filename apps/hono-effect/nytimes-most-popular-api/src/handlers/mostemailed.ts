import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const mostemailedHandler = new Hono().get(
  '/mostemailed/:section/:time-period.json',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        section: Schema.Literals([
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
        ]),
        'time-period': Schema.Literals(['1', '7', '30']),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
