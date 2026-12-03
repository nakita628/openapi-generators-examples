import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IncidentModifiedAtSchema,
  IncidentsSchema,
  TypeOverIncidentsSchema,
  VideogameOverIncidentsSchema,
} from '../components'

const t = initTRPC.create()

export const incidentsRouter = t.router({
  getIncidents: t.procedure
    .input(
      type({
        'page?': type('number.integer >= 1').or(
          type({
            'number?': 'number.integer >= 1',
            'size?': 'number.integer >= 1 & number.integer <= 100',
            '+': 'reject',
          }),
        ),
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
        'type?': TypeOverIncidentsSchema,
        'since?': IncidentModifiedAtSchema,
        'videogame?': VideogameOverIncidentsSchema,
      }),
    )
    .output(IncidentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
