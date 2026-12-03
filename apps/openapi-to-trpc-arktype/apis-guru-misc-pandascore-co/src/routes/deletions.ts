import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeletionIncidentsSchema,
  IncidentModifiedAtSchema,
  TypeOverDeletionIncidentsSchema,
  VideogameOverDeletionIncidentsSchema,
} from '../components'

const t = initTRPC.create()

export const deletionsRouter = t.router({
  getDeletions: t.procedure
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
        'type?': TypeOverDeletionIncidentsSchema,
        'since?': IncidentModifiedAtSchema,
        'videogame?': VideogameOverDeletionIncidentsSchema,
      }),
    )
    .output(DeletionIncidentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
