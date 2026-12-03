import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const statisticsHandler = new Hono()
  .get(
    '/statistics/v1/Scorings/consolidated',
    tbValidator(
      'query',
      Type.Object({
        DeviceToken: Type.Optional(Type.String({ examples: [''] })),
        StartDate: Type.Optional(Type.String({ examples: ['2021-01-17T01:04:22.840Z'] })),
        EndDate: Type.Optional(Type.String({ examples: ['2021-01-18T01:04:22.840Z'] })),
        Tag: Type.Optional(Type.String({ examples: [''] })),
        InstanceId: Type.Optional(Type.String({ examples: [''] })),
        AppId: Type.Optional(Type.String({ examples: [''] })),
        CompanyId: Type.Optional(Type.String({ examples: [''] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/consolidated/daily',
    tbValidator(
      'query',
      Type.Object({
        DeviceToken: Type.Optional(Type.String({ examples: [''] })),
        StartDate: Type.Optional(Type.String({ examples: ['2021-01-17T01:04:22.840Z'] })),
        EndDate: Type.Optional(Type.String({ examples: ['2021-01-18T01:04:22.840Z'] })),
        Tag: Type.Optional(Type.String({ examples: [''] })),
        InstanceId: Type.Optional(Type.String({ examples: [''] })),
        AppId: Type.Optional(Type.String({ examples: [''] })),
        CompanyId: Type.Optional(Type.String({ examples: [''] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/individual/',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String({ examples: ['2021-01-01'] })),
        endDate: Type.Optional(Type.String({ examples: ['2021-01-30'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/individual/daily',
    tbValidator(
      'query',
      Type.Object({
        Tag: Type.Optional(Type.String({ examples: [''] })),
        StartDate: Type.Optional(Type.String({ examples: ['2021-01-01'] })),
        EndDate: Type.Optional(Type.String({ examples: ['2021-01-20'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/consolidated',
    tbValidator(
      'query',
      Type.Object({
        DeviceToken: Type.Optional(Type.String({ examples: [''] })),
        StartDate: Type.Optional(Type.String({ examples: ['2021-01-18'] })),
        EndDate: Type.Optional(Type.String({ examples: ['2021-03-18'] })),
        Tag: Type.Optional(Type.String({ examples: [''] })),
        InstanceId: Type.Optional(Type.String({ examples: [''] })),
        AppId: Type.Optional(Type.String({ examples: [''] })),
        CompanyId: Type.Optional(Type.String({ examples: [''] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/consolidated/daily',
    tbValidator(
      'query',
      Type.Object({
        DeviceToken: Type.Optional(Type.String({ examples: [''] })),
        StartDate: Type.Optional(Type.String({ examples: ['2021-01-17'] })),
        EndDate: Type.Optional(Type.String({ examples: ['2021-01-18'] })),
        Tag: Type.Optional(Type.String({ examples: [''] })),
        InstanceId: Type.Optional(Type.String({ examples: [''] })),
        AppId: Type.Optional(Type.String({ examples: [''] })),
        CompanyId: Type.Optional(Type.String({ examples: [''] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/individual/',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String({ examples: ['2021-01-01'] })),
        endDate: Type.Optional(Type.String({ examples: ['2021-01-30'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/individual/daily/',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String({ examples: ['2021-03-30'] })),
        endDate: Type.Optional(Type.String({ examples: ['2021-03-30'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
