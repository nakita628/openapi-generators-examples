import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const formatHandler = new Hono()
  .get(
    '/:format/DriverRaceProjections/:raceid',
    sValidator('param', type({ format: "'xml' | 'json'", raceid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/driver/:driverid',
    sValidator('param', type({ format: "'xml' | 'json'", driverid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/drivers', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:format/raceresult/:raceid',
    sValidator('param', type({ format: "'xml' | 'json'", raceid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/races/:season',
    sValidator('param', type({ format: "'xml' | 'json'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:format/series', sValidator('param', type({ format: "'xml' | 'json'" })), (c) => { throw new Error('Not implemented') })
