import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CodeHexSchema,
  ConfigRequestSchema,
  CustomSchema,
  IdReadOnlySchema,
  ItemProtocolSchema,
  ItemSchema,
  ItemTypeSchema,
  LabelSchema,
  LocationRequestSchema,
  MetadataSchema,
  MoveCountSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeMovedSchema,
  TimeUpdatedSchema,
} from '../components'

const t = initTRPC.create()

export const itemsRouter = t.router({
  getItems: t.procedure
    .input(
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': 'string',
        'after_code?': 'string',
        'before?': 'string',
        'before_id?': 'string',
        'before_code?': 'string',
        'from?': 'string',
        'from_id?': 'string',
        'from_code?': 'string',
        'id_only?': 'boolean',
        'limit?': 'number.integer',
        'populate?': 'string',
        'results_only?': 'boolean',
        'select?': 'string',
        'sort?': 'string',
        'until?': 'string',
        'until_id?': 'string',
        'timeout_s?': 'number',
        'until_code?': 'string',
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'code_hex?': CodeHexSchema,
        'is_present?': 'boolean',
        'label?': LabelSchema,
        'location?': IdReadOnlySchema,
        'metadata?': 'string',
        'move_count?': MoveCountSchema,
        'protocol?': ItemProtocolSchema,
        'sets?': IdReadOnlySchema,
        'technology?': TechnologySchema,
        'text?': 'string',
        'time_last_present?': 'string',
        'time_moved?': TimeMovedSchema,
        'type?': ItemTypeSchema,
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(ItemSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItems: t.procedure
    .input(ItemSchema)
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItemsId: t.procedure
    .input(
      type({
        id: 'string',
        'config_request?': ConfigRequestSchema,
        'custom?': CustomSchema,
        'label?': LabelSchema,
        'location_request?': LocationRequestSchema,
        'metadata?': MetadataSchema,
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
