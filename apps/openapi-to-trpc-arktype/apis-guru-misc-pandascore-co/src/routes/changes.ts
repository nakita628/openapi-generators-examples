import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChangeIncidentsSchema,
  IncidentModifiedAtSchema,
  TypeOverChangeIncidentsSchema,
  VideogameOverChangeIncidentsSchema,
} from '../components'

const t = initTRPC.create()

export const changesRouter = t.router({
  getChanges: t.procedure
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
        'type?': TypeOverChangeIncidentsSchema,
        'since?': IncidentModifiedAtSchema,
        'videogame?': VideogameOverChangeIncidentsSchema,
      }),
    )
    .output(ChangeIncidentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
