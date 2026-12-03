import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IdReadOnlySchema,
  IdSchema,
  LabelSchema,
  LocationRuleParametersSchema,
  LocationRuleSchema,
  LocationRuleTypeSchema,
  LocationRuleUpdateSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  RuleEnabledSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

const t = initTRPC.create()

export const locationrulesRouter = t.router({
  getLocationrules: t.procedure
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
        'type?': LocationRuleTypeSchema,
        'enabled?': RuleEnabledSchema,
      }),
    )
    .output(
      type(ResponseEnvelopeSchema).and(type({ 'results?': type(LocationRuleSchema).array() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocationrules: t.procedure
    .input(LocationRuleUpdateSchema)
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationrulesId: t.procedure
    .input(type({ id: 'string' }))
    .output(LocationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocationrulesId: t.procedure
    .input(
      type({
        id: 'string',
        'conditions?': type({ 'from_location?': IdSchema, 'to_location?': IdSchema }).describe(
          'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
        ),
        'enabled?': RuleEnabledSchema,
        'label?': LabelSchema,
        'parameters?': LocationRuleParametersSchema,
        'type?': LocationRuleTypeSchema,
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocationrulesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
