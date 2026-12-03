import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdditionIncidentsSchema,
  IncidentModifiedAtSchema,
  TypeOverAdditionIncidentsSchema,
  VideogameOverAdditionIncidentsSchema,
} from '../components'

const t = initTRPC.create()

export const additionsRouter = t.router({
  getAdditions: t.procedure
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
        'type?': TypeOverAdditionIncidentsSchema,
        'since?': IncidentModifiedAtSchema,
        'videogame?': VideogameOverAdditionIncidentsSchema,
      }),
    )
    .output(AdditionIncidentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
