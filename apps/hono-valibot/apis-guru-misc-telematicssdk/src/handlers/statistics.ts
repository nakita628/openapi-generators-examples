import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const statisticsHandler = new Hono()
  .get(
    '/statistics/v1/Scorings/consolidated',
    sValidator(
      'query',
      v.partial(
        v.object({
          DeviceToken: v.pipe(v.string(), v.metadata({ examples: [''] })),
          StartDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-17T01:04:22.840Z'] })),
          EndDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-18T01:04:22.840Z'] })),
          Tag: v.pipe(v.string(), v.metadata({ examples: [''] })),
          InstanceId: v.pipe(v.string(), v.metadata({ examples: [''] })),
          AppId: v.pipe(v.string(), v.metadata({ examples: [''] })),
          CompanyId: v.pipe(v.string(), v.metadata({ examples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/consolidated/daily',
    sValidator(
      'query',
      v.partial(
        v.object({
          DeviceToken: v.pipe(v.string(), v.metadata({ examples: [''] })),
          StartDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-17T01:04:22.840Z'] })),
          EndDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-18T01:04:22.840Z'] })),
          Tag: v.pipe(v.string(), v.metadata({ examples: [''] })),
          InstanceId: v.pipe(v.string(), v.metadata({ examples: [''] })),
          AppId: v.pipe(v.string(), v.metadata({ examples: [''] })),
          CompanyId: v.pipe(v.string(), v.metadata({ examples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/individual/',
    sValidator(
      'query',
      v.partial(
        v.object({
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-30'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/individual/daily',
    sValidator(
      'query',
      v.partial(
        v.object({
          Tag: v.pipe(v.string(), v.metadata({ examples: [''] })),
          StartDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01'] })),
          EndDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-20'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/consolidated',
    sValidator(
      'query',
      v.partial(
        v.object({
          DeviceToken: v.pipe(v.string(), v.metadata({ examples: [''] })),
          StartDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-18'] })),
          EndDate: v.pipe(v.string(), v.metadata({ examples: ['2021-03-18'] })),
          Tag: v.pipe(v.string(), v.metadata({ examples: [''] })),
          InstanceId: v.pipe(v.string(), v.metadata({ examples: [''] })),
          AppId: v.pipe(v.string(), v.metadata({ examples: [''] })),
          CompanyId: v.pipe(v.string(), v.metadata({ examples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/consolidated/daily',
    sValidator(
      'query',
      v.partial(
        v.object({
          DeviceToken: v.pipe(v.string(), v.metadata({ examples: [''] })),
          StartDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-17'] })),
          EndDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-18'] })),
          Tag: v.pipe(v.string(), v.metadata({ examples: [''] })),
          InstanceId: v.pipe(v.string(), v.metadata({ examples: [''] })),
          AppId: v.pipe(v.string(), v.metadata({ examples: [''] })),
          CompanyId: v.pipe(v.string(), v.metadata({ examples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/individual/',
    sValidator(
      'query',
      v.partial(
        v.object({
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-30'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/individual/daily/',
    sValidator(
      'query',
      v.partial(
        v.object({
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2021-03-30'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2021-03-30'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
