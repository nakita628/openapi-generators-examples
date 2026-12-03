import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CustomSchema,
  IdReadOnlySchema,
  LabelSchema,
  LocationSchema,
  MetadataSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../components'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocations: t.procedure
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
        'label?': LabelSchema,
        'metadata?': 'string',
        'text?': 'string',
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(LocationSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocations: t.procedure
    .input(LocationSchema)
    .output(ResponseDefaultResourceSchema)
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
    .input(
      type({
        id: 'string',
        'custom?': CustomSchema,
        'label?': LabelSchema,
        'metadata?': MetadataSchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'url?': UrlSchema,
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
