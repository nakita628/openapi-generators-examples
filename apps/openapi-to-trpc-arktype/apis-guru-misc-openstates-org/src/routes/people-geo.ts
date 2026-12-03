import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PersonIncludeSchema, PersonListSchema } from '../components'

const t = initTRPC.create()

export const peopleGeoRouter = t.router({
  getPeopleGeo: t.procedure
    .input(
      type({
        lat: type('number').describe('Latitude of point.'),
        lng: type('number').describe('Longitude of point.'),
        'include?': type(PersonIncludeSchema)
          .array()
          .describe('Additional information to include in the response.'),
        'apikey?': 'string',
      }),
    )
    .output(PersonListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
