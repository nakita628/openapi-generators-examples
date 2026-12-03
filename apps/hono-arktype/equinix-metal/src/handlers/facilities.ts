import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FindFacilitiesIncludeParameterInnerSchema } from '../components'

export const facilitiesHandler = new Hono().get(
  '/facilities',
  sValidator(
    'query',
    type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FindFacilitiesIncludeParameterInnerSchema).array(),
      ),
      'exclude?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FindFacilitiesIncludeParameterInnerSchema).array(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
