import { t, type UnwrapSchema } from 'elysia'
import { EventRuleSchema, PaginationSchema, RulesetSchema } from '../../components/schemas'

export const RulesetsModel = {
  listRulesetsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
  }),
  listRulesetsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listRulesetsResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ rulesets: t.Optional(t.Array(RulesetSchema)) }),
  ]),
  listRulesetsResponse401: t.Unknown(),
  listRulesetsResponse403: t.Unknown(),
  listRulesetsResponse404: t.Unknown(),
  createRulesetHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createRulesetBody: t.Object({ ruleset: t.Intersect([RulesetSchema, t.Object({})]) }),
  createRulesetResponse201: t.Object({ ruleset: t.Optional(RulesetSchema) }),
  createRulesetResponse400: t.Unknown(),
  createRulesetResponse401: t.Unknown(),
  createRulesetResponse403: t.Unknown(),
  createRulesetResponse404: t.Unknown(),
  getRulesetParams: t.Object({ id: t.String() }),
  getRulesetHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getRulesetResponse200: t.Object({ ruleset: t.Optional(RulesetSchema) }),
  getRulesetResponse400: t.Unknown(),
  getRulesetResponse401: t.Unknown(),
  getRulesetResponse403: t.Unknown(),
  getRulesetResponse404: t.Unknown(),
  updateRulesetParams: t.Object({ id: t.String() }),
  updateRulesetHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateRulesetBody: t.Object({ ruleset: RulesetSchema }),
  updateRulesetResponse200: t.Object({ ruleset: t.Optional(RulesetSchema) }),
  updateRulesetResponse400: t.Unknown(),
  updateRulesetResponse401: t.Unknown(),
  updateRulesetResponse403: t.Unknown(),
  updateRulesetResponse404: t.Unknown(),
  updateRulesetResponse405: t.Unknown(),
  updateRulesetResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  deleteRulesetParams: t.Object({ id: t.String() }),
  deleteRulesetHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteRulesetResponse400: t.Unknown(),
  deleteRulesetResponse401: t.Unknown(),
  deleteRulesetResponse403: t.Unknown(),
  deleteRulesetResponse404: t.Unknown(),
  deleteRulesetResponse405: t.Unknown(),
  deleteRulesetResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  listRulesetEventRulesParams: t.Object({ id: t.String() }),
  listRulesetEventRulesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
  }),
  listRulesetEventRulesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listRulesetEventRulesResponse200: t.Intersect([
    PaginationSchema,
    t.Object({
      rules: t.Optional(
        t.Array(EventRuleSchema, { description: 'The paginated list of rules of the Ruleset.' }),
      ),
    }),
  ]),
  listRulesetEventRulesResponse401: t.Unknown(),
  listRulesetEventRulesResponse403: t.Unknown(),
  listRulesetEventRulesResponse404: t.Unknown(),
  createRulesetEventRuleParams: t.Object({ id: t.String() }),
  createRulesetEventRuleHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createRulesetEventRuleBody: t.Object({ rule: EventRuleSchema }),
  createRulesetEventRuleResponse201: t.Object({ rule: t.Optional(EventRuleSchema) }),
  createRulesetEventRuleResponse400: t.Unknown(),
  createRulesetEventRuleResponse401: t.Unknown(),
  createRulesetEventRuleResponse403: t.Unknown(),
  createRulesetEventRuleResponse404: t.Unknown(),
  createRulesetEventRuleResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  getRulesetEventRuleParams: t.Object({ id: t.String(), rule_id: t.String() }),
  getRulesetEventRuleHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getRulesetEventRuleResponse200: t.Object({ rule: t.Optional(EventRuleSchema) }),
  getRulesetEventRuleResponse400: t.Unknown(),
  getRulesetEventRuleResponse401: t.Unknown(),
  getRulesetEventRuleResponse403: t.Unknown(),
  getRulesetEventRuleResponse404: t.Unknown(),
  updateRulesetEventRuleParams: t.Object({ id: t.String(), rule_id: t.String() }),
  updateRulesetEventRuleHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateRulesetEventRuleBody: t.Object({
    rule: t.Optional(EventRuleSchema),
    rule_id: t.String({ description: 'The id of the Event Rule to update.' }),
  }),
  updateRulesetEventRuleResponse200: t.Object({ rule: t.Optional(EventRuleSchema) }),
  updateRulesetEventRuleResponse400: t.Unknown(),
  updateRulesetEventRuleResponse401: t.Unknown(),
  updateRulesetEventRuleResponse403: t.Unknown(),
  updateRulesetEventRuleResponse404: t.Unknown(),
  updateRulesetEventRuleResponse405: t.Unknown(),
  updateRulesetEventRuleResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
  deleteRulesetEventRuleParams: t.Object({ id: t.String(), rule_id: t.String() }),
  deleteRulesetEventRuleHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteRulesetEventRuleResponse400: t.Unknown(),
  deleteRulesetEventRuleResponse401: t.Unknown(),
  deleteRulesetEventRuleResponse403: t.Unknown(),
  deleteRulesetEventRuleResponse404: t.Unknown(),
  deleteRulesetEventRuleResponse405: t.Unknown(),
  deleteRulesetEventRuleResponse409: t.Object(
    {
      error: t.Optional(
        t.Object(
          {
            code: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
            message: t.ReadonlyOptional(
              t.String({ description: 'Error message string', readOnly: true }),
            ),
            errors: t.ReadonlyOptional(
              t.Array(t.String({ description: 'Human-readable error details', readOnly: true }), {
                readOnly: true,
              }),
            ),
          },
          { example: { message: 'Not Found', code: 2100 } },
        ),
      ),
    },
    { description: 'Generic error response from the PagerDuty API' },
  ),
} as const

export type RulesetsModel = {
  [k in keyof typeof RulesetsModel]: UnwrapSchema<(typeof RulesetsModel)[k]>
}
