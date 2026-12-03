import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statisticsHandler = new Hono()
  .get(
    '/statistics/v1/Scorings/consolidated',
    sValidator(
      'query',
      z.object({
        DeviceToken: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        StartDate: z
          .string()
          .meta({ examples: ['2021-01-17T01:04:22.840Z'] })
          .exactOptional(),
        EndDate: z
          .string()
          .meta({ examples: ['2021-01-18T01:04:22.840Z'] })
          .exactOptional(),
        Tag: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        InstanceId: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        AppId: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        CompanyId: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/consolidated/daily',
    sValidator(
      'query',
      z.object({
        DeviceToken: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        StartDate: z
          .string()
          .meta({ examples: ['2021-01-17T01:04:22.840Z'] })
          .exactOptional(),
        EndDate: z
          .string()
          .meta({ examples: ['2021-01-18T01:04:22.840Z'] })
          .exactOptional(),
        Tag: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        InstanceId: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        AppId: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        CompanyId: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/individual/',
    sValidator(
      'query',
      z.object({
        startDate: z
          .string()
          .meta({ examples: ['2021-01-01'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2021-01-30'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/individual/daily',
    sValidator(
      'query',
      z.object({
        Tag: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        StartDate: z
          .string()
          .meta({ examples: ['2021-01-01'] })
          .exactOptional(),
        EndDate: z
          .string()
          .meta({ examples: ['2021-01-20'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/consolidated',
    sValidator(
      'query',
      z.object({
        DeviceToken: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        StartDate: z
          .string()
          .meta({ examples: ['2021-01-18'] })
          .exactOptional(),
        EndDate: z
          .string()
          .meta({ examples: ['2021-03-18'] })
          .exactOptional(),
        Tag: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        InstanceId: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        AppId: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        CompanyId: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/consolidated/daily',
    sValidator(
      'query',
      z.object({
        DeviceToken: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        StartDate: z
          .string()
          .meta({ examples: ['2021-01-17'] })
          .exactOptional(),
        EndDate: z
          .string()
          .meta({ examples: ['2021-01-18'] })
          .exactOptional(),
        Tag: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        InstanceId: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        AppId: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        CompanyId: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/individual/',
    sValidator(
      'query',
      z.object({
        startDate: z
          .string()
          .meta({ examples: ['2021-01-01'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2021-01-30'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/individual/daily/',
    sValidator(
      'query',
      z.object({
        startDate: z
          .string()
          .meta({ examples: ['2021-03-30'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2021-03-30'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
