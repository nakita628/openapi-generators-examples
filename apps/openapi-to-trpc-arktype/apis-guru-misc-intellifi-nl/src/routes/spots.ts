import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IdReadOnlySchema,
  IsOnlineSchema,
  RequestCounterSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  SerialNumberSchema,
  SpotGetSchema,
  SpotSetCreateSchema,
  SpotSetSchema,
  SpotUpdateSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

const t = initTRPC.create()

export const spotsRouter = t.router({
  getSpots: t.procedure
    .input(
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': 'string',
        'before?': 'string',
        'before_id?': 'string',
        'from?': 'string',
        'from_id?': 'string',
        'id_only?': 'boolean',
        'limit?': 'number.integer',
        'populate?': 'string',
        'results_only?': 'boolean',
        'select?': 'string',
        'sort?': 'string',
        'until?': 'string',
        'until_id?': 'string',
        'timeout_s?': 'number',
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'is_online?': IsOnlineSchema,
        'request_counter?': RequestCounterSchema,
        'serial_number?': SerialNumberSchema,
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(SpotGetSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpotsId: t.procedure
    .input(type({ id: 'string' }))
    .output(SpotGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpotsId: t.procedure
    .input(type({ id: 'string', body: SpotUpdateSchema }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpotsIdSets: t.procedure
    .input(type({ id: 'string' }))
    .output(SpotSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpotsIdSets: t.procedure
    .input(type({ id: 'string', body: SpotSetCreateSchema }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpotsIdSetsSetId: t.procedure
    .input(type({ id: 'string', setId: 'string' }))
    .output(SpotSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpotsIdSetsSetId: t.procedure
    .input(
      type({
        id: 'string',
        setId: 'string',
        'delete?': type('boolean').describe(
          'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
        ),
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
