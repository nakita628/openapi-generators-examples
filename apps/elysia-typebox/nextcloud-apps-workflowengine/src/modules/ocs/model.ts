import { t, type UnwrapSchema } from 'elysia'
import { CheckSchema, OCSMetaSchema, RuleSchema } from '../../components/schemas'

export const OcsModel = {
  globalWorkflowsIndexHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  globalWorkflowsIndexResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.Array(RuleSchema)) }),
  }),
  globalWorkflowsIndexResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  globalWorkflowsIndexResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  globalWorkflowsCreateHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  globalWorkflowsCreateBody: t.Object({
    class: t.String({ minLength: 1, description: 'Operation class to execute' }),
    name: t.String({ description: 'Name of the workflow rule' }),
    checks: t.Array(CheckSchema, {
      description: 'List of conditions that need to apply for the rule to match',
    }),
    operation: t.String({ description: 'Operation class to execute on match' }),
    entity: t.String({ description: 'The matched entity' }),
    events: t.Array(t.String({ minLength: 1 }), {
      description: 'The list of events on which the rule should be validated',
    }),
  }),
  globalWorkflowsCreateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RuleSchema }),
  }),
  globalWorkflowsCreateResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  globalWorkflowsCreateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  globalWorkflowsCreateResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  globalWorkflowsShowParams: t.Object({ id: t.String() }),
  globalWorkflowsShowHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  globalWorkflowsShowResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Union([RuleSchema, t.Array(t.Unknown(), { maxItems: 0 })]),
    }),
  }),
  globalWorkflowsShowResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  globalWorkflowsShowResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  globalWorkflowsUpdateParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  globalWorkflowsUpdateHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  globalWorkflowsUpdateBody: t.Object({
    name: t.String({ description: 'Name of the workflow rule' }),
    checks: t.Array(CheckSchema, {
      description: 'List of conditions that need to apply for the rule to match',
    }),
    operation: t.String({ description: 'Operation action to execute on match' }),
    entity: t.String({ description: 'The matched entity' }),
    events: t.Array(t.String({ minLength: 1 }), {
      description: 'The list of events on which the rule should be validated',
    }),
  }),
  globalWorkflowsUpdateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RuleSchema }),
  }),
  globalWorkflowsUpdateResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  globalWorkflowsUpdateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  globalWorkflowsUpdateResponse403: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  globalWorkflowsDestroyParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  globalWorkflowsDestroyHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  globalWorkflowsDestroyResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Boolean() }),
  }),
  globalWorkflowsDestroyResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  globalWorkflowsDestroyResponse403: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  userWorkflowsIndexHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  userWorkflowsIndexResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.Array(RuleSchema)) }),
  }),
  userWorkflowsIndexResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userWorkflowsCreateHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  userWorkflowsCreateBody: t.Object({
    class: t.String({ minLength: 1, description: 'Operation class to execute' }),
    name: t.String({ description: 'Name of the workflow rule' }),
    checks: t.Array(CheckSchema, {
      description: 'List of conditions that need to apply for the rule to match',
    }),
    operation: t.String({ description: 'Operation class to execute on match' }),
    entity: t.String({ description: 'The matched entity' }),
    events: t.Array(t.String({ minLength: 1 }), {
      description: 'The list of events on which the rule should be validated',
    }),
  }),
  userWorkflowsCreateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RuleSchema }),
  }),
  userWorkflowsCreateResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userWorkflowsCreateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userWorkflowsShowParams: t.Object({ id: t.String() }),
  userWorkflowsShowHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  userWorkflowsShowResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Union([RuleSchema, t.Array(t.Unknown(), { maxItems: 0 })]),
    }),
  }),
  userWorkflowsShowResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userWorkflowsUpdateParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userWorkflowsUpdateHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  userWorkflowsUpdateBody: t.Object({
    name: t.String({ description: 'Name of the workflow rule' }),
    checks: t.Array(CheckSchema, {
      description: 'List of conditions that need to apply for the rule to match',
    }),
    operation: t.String({ description: 'Operation action to execute on match' }),
    entity: t.String({ description: 'The matched entity' }),
    events: t.Array(t.String({ minLength: 1 }), {
      description: 'The list of events on which the rule should be validated',
    }),
  }),
  userWorkflowsUpdateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RuleSchema }),
  }),
  userWorkflowsUpdateResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userWorkflowsUpdateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userWorkflowsUpdateResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userWorkflowsDestroyParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userWorkflowsDestroyHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  userWorkflowsDestroyResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Boolean() }),
  }),
  userWorkflowsDestroyResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userWorkflowsDestroyResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
