import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const statisticsHandler = new Hono()
  .get(
    '/statistics/v1/Scorings/consolidated',
    sValidator(
      'query',
      type({
        'DeviceToken?': 'string',
        'StartDate?': 'string',
        'EndDate?': 'string',
        'Tag?': 'string',
        'InstanceId?': 'string',
        'AppId?': 'string',
        'CompanyId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/consolidated/daily',
    sValidator(
      'query',
      type({
        'DeviceToken?': 'string',
        'StartDate?': 'string',
        'EndDate?': 'string',
        'Tag?': 'string',
        'InstanceId?': 'string',
        'AppId?': 'string',
        'CompanyId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/individual/',
    sValidator('query', type({ 'startDate?': 'string', 'endDate?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/individual/daily',
    sValidator('query', type({ 'Tag?': 'string', 'StartDate?': 'string', 'EndDate?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/consolidated',
    sValidator(
      'query',
      type({
        'DeviceToken?': 'string',
        'StartDate?': 'string',
        'EndDate?': 'string',
        'Tag?': 'string',
        'InstanceId?': 'string',
        'AppId?': 'string',
        'CompanyId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/consolidated/daily',
    sValidator(
      'query',
      type({
        'DeviceToken?': 'string',
        'StartDate?': 'string',
        'EndDate?': 'string',
        'Tag?': 'string',
        'InstanceId?': 'string',
        'AppId?': 'string',
        'CompanyId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/individual/',
    sValidator('query', type({ 'startDate?': 'string', 'endDate?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/individual/daily/',
    sValidator('query', type({ 'startDate?': 'string', 'endDate?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
