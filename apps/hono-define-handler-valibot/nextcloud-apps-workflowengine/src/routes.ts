import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OperatorSchema = v.picklist([
  'is',
  'in',
  'match',
  'less',
  'greater',
  'matchesIPv4',
  'matchesIPv6',
  '!is',
  '!in',
  '!match',
  '!less',
  '!greater',
  '!matchesIPv4',
  '!matchesIPv6',
])

export type Operator = v.InferOutput<typeof OperatorSchema>

export const CheckSchema = v.object({
  class: v.pipe(v.string(), v.minCodePoints(1)),
  value: v.string(),
  operator: OperatorSchema,
})

export type Check = v.InferOutput<typeof CheckSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const RuleSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  class: v.pipe(v.string(), v.minCodePoints(1)),
  name: v.string(),
  checks: v.array(CheckSchema),
  operation: v.string(),
  entity: v.pipe(v.string(), v.minCodePoints(1)),
  events: v.array(v.pipe(v.string(), v.minCodePoints(1))),
})

export type Rule = v.InferOutput<typeof RuleSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.array(RuleSchema)) }),
  }),
})

export const postOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    class: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Operation class to execute'),
    ),
    name: v.pipe(v.string(), v.description('Name of the workflow rule')),
    checks: v.pipe(
      v.array(CheckSchema),
      v.description('List of conditions that need to apply for the rule to match'),
    ),
    operation: v.pipe(v.string(), v.description('Operation class to execute on match')),
    entity: v.pipe(v.string(), v.description('The matched entity')),
    events: v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(1))),
      v.description('The list of events on which the rule should be validated'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
})

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.union([RuleSchema, v.pipe(v.array(v.any()), v.maxLength(0))]),
    }),
  }),
})

export const putOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    name: v.pipe(v.string(), v.description('Name of the workflow rule')),
    checks: v.pipe(
      v.array(CheckSchema),
      v.description('List of conditions that need to apply for the rule to match'),
    ),
    operation: v.pipe(v.string(), v.description('Operation action to execute on match')),
    entity: v.pipe(v.string(), v.description('The matched entity')),
    events: v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(1))),
      v.description('The list of events on which the rule should be validated'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
})

export const deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }),
})

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.array(RuleSchema)) }),
  }),
})

export const postOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    class: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Operation class to execute'),
    ),
    name: v.pipe(v.string(), v.description('Name of the workflow rule')),
    checks: v.pipe(
      v.array(CheckSchema),
      v.description('List of conditions that need to apply for the rule to match'),
    ),
    operation: v.pipe(v.string(), v.description('Operation class to execute on match')),
    entity: v.pipe(v.string(), v.description('The matched entity')),
    events: v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(1))),
      v.description('The list of events on which the rule should be validated'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
})

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.union([RuleSchema, v.pipe(v.array(v.any()), v.maxLength(0))]),
    }),
  }),
})

export const putOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    name: v.pipe(v.string(), v.description('Name of the workflow rule')),
    checks: v.pipe(
      v.array(CheckSchema),
      v.description('List of conditions that need to apply for the rule to match'),
    ),
    operation: v.pipe(v.string(), v.description('Operation action to execute on match')),
    entity: v.pipe(v.string(), v.description('The matched entity')),
    events: v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(1))),
      v.description('The list of events on which the rule should be validated'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
})

export const deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }),
})
