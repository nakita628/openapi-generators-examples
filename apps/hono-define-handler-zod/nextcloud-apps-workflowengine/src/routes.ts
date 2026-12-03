import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OperatorSchema = z.enum([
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

export type Operator = z.infer<typeof OperatorSchema>

export const CheckSchema = z.object({
  class: z.string().min(1),
  value: z.string(),
  operator: OperatorSchema,
})

export type Check = z.infer<typeof CheckSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const RuleSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  class: z.string().min(1),
  name: z.string(),
  checks: z.array(CheckSchema),
  operation: z.string(),
  entity: z.string().min(1),
  events: z.array(z.string().min(1)),
})

export type Rule = z.infer<typeof RuleSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(RuleSchema)) }),
  }),
})

export const postOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    class: z.string().min(1).meta({ description: 'Operation class to execute' }),
    name: z.string().meta({ description: 'Name of the workflow rule' }),
    checks: z
      .array(CheckSchema)
      .meta({ description: 'List of conditions that need to apply for the rule to match' }),
    operation: z.string().meta({ description: 'Operation class to execute on match' }),
    entity: z.string().meta({ description: 'The matched entity' }),
    events: z
      .array(z.string().min(1))
      .meta({ description: 'The list of events on which the rule should be validated' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
})

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.union([RuleSchema, z.array(z.any()).max(0)]) }),
  }),
})

export const putOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    name: z.string().meta({ description: 'Name of the workflow rule' }),
    checks: z
      .array(CheckSchema)
      .meta({ description: 'List of conditions that need to apply for the rule to match' }),
    operation: z.string().meta({ description: 'Operation action to execute on match' }),
    entity: z.string().meta({ description: 'The matched entity' }),
    events: z
      .array(z.string().min(1))
      .meta({ description: 'The list of events on which the rule should be validated' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
})

export const deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }),
})

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(RuleSchema)) }),
  }),
})

export const postOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    class: z.string().min(1).meta({ description: 'Operation class to execute' }),
    name: z.string().meta({ description: 'Name of the workflow rule' }),
    checks: z
      .array(CheckSchema)
      .meta({ description: 'List of conditions that need to apply for the rule to match' }),
    operation: z.string().meta({ description: 'Operation class to execute on match' }),
    entity: z.string().meta({ description: 'The matched entity' }),
    events: z
      .array(z.string().min(1))
      .meta({ description: 'The list of events on which the rule should be validated' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
})

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.union([RuleSchema, z.array(z.any()).max(0)]) }),
  }),
})

export const putOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    name: z.string().meta({ description: 'Name of the workflow rule' }),
    checks: z
      .array(CheckSchema)
      .meta({ description: 'List of conditions that need to apply for the rule to match' }),
    operation: z.string().meta({ description: 'Operation action to execute on match' }),
    entity: z.string().meta({ description: 'The matched entity' }),
    events: z
      .array(z.string().min(1))
      .meta({ description: 'The list of events on which the rule should be validated' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
})

export const deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }),
})
