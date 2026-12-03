import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BootCountSchema,
  ConfigRequestSchema,
  ConfigSchema,
  IdReadOnlySchema,
  NameSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  RestartRequestSchema,
  ServiceSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
  VersionSchema,
} from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure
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
        'name?': NameSchema,
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(ServiceSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesId: t.procedure
    .input(
      type({
        id: 'string',
        'boot_count?': BootCountSchema,
        'config?': ConfigSchema,
        'config_request?': ConfigRequestSchema,
        'name?': NameSchema,
        'restart_request?': RestartRequestSchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'url?': UrlSchema,
        'version?': VersionSchema,
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
