import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CheckSchema, OCSMetaSchema, RuleSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobal: t.procedure
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type(RuleSchema).array() }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobal: t.procedure
    .input(
      type({
        class: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Operation class to execute'),
        name: type('string').describe('Name of the workflow rule'),
        checks: type(CheckSchema)
          .array()
          .describe('List of conditions that need to apply for the rule to match'),
        operation: type('string').describe('Operation class to execute on match'),
        entity: type('string').describe('The matched entity'),
        events: type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe('The list of events on which the rule should be validated'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RuleSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type(RuleSchema).or(type('unknown[]').and(type('unknown[] <= 0'))),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string').describe('Name of the workflow rule'),
        checks: type(CheckSchema)
          .array()
          .describe('List of conditions that need to apply for the rule to match'),
        operation: type('string').describe('Operation action to execute on match'),
        entity: type('string').describe('The matched entity'),
        events: type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe('The list of events on which the rule should be validated'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RuleSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUser: t.procedure
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type(RuleSchema).array() }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsWorkflowengineApiV1WorkflowsUser: t.procedure
    .input(
      type({
        class: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Operation class to execute'),
        name: type('string').describe('Name of the workflow rule'),
        checks: type(CheckSchema)
          .array()
          .describe('List of conditions that need to apply for the rule to match'),
        operation: type('string').describe('Operation class to execute on match'),
        entity: type('string').describe('The matched entity'),
        events: type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe('The list of events on which the rule should be validated'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RuleSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type(RuleSchema).or(type('unknown[]').and(type('unknown[] <= 0'))),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string').describe('Name of the workflow rule'),
        checks: type(CheckSchema)
          .array()
          .describe('List of conditions that need to apply for the rule to match'),
        operation: type('string').describe('Operation action to execute on match'),
        entity: type('string').describe('The matched entity'),
        events: type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe('The list of events on which the rule should be validated'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RuleSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
