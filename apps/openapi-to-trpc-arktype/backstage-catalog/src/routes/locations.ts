import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EntitySchema,
  JsonObjectSchema,
  LocationSchema,
  LocationsQueryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocations: t.procedure.output(type(type({ data: LocationSchema })).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLocations: t.procedure
    .input(
      type({
        'dryRun?': 'string',
        'onConflict?': "'refresh' | 'reject'",
        target: 'string',
        type: 'string',
      }),
    )
    .output(
      type({
        'exists?': 'boolean',
        entities: type(EntitySchema).array(),
        location: LocationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocationsByQuery: t.procedure
    .input(type({ 'cursor?': 'string', 'limit?': 'number', 'query?': JsonObjectSchema }))
    .output(LocationsQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(LocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocationsId: t.procedure
    .input(type({ id: 'string', type: 'string', target: 'string' }))
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocationsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocationsByEntityKindNamespaceName: t.procedure
    .input(type({ kind: 'string', namespace: 'string', name: 'string' }))
    .output(LocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
