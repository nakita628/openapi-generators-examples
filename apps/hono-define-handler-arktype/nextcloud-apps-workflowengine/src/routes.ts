import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OperatorSchema = type(
  "'is' | 'in' | 'match' | 'less' | 'greater' | 'matchesIPv4' | 'matchesIPv6' | '!is' | '!in' | '!match' | '!less' | '!greater' | '!matchesIPv4' | '!matchesIPv6'",
)

export type Operator = typeof OperatorSchema.infer

export const CheckSchema = type({
  class: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  value: 'string',
  operator: OperatorSchema,
})

export type Check = typeof CheckSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMeta = typeof OCSMetaSchema.infer

export const RuleSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  class: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: 'string',
  checks: type(CheckSchema).array(),
  operation: 'string',
  entity: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  events: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
})

export type Rule = typeof RuleSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type(RuleSchema).array() }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RuleSchema }) })['~standard'],
  },
})

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type(RuleSchema).or(type('unknown[]').and(type('unknown[] <= 0'))),
      }),
    })['~standard'],
  },
})

export const putOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RuleSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) })['~standard'],
  },
})

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type(RuleSchema).array() }) }),
    })['~standard'],
  },
})

export const postOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RuleSchema }) })['~standard'],
  },
})

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type(RuleSchema).or(type('unknown[]').and(type('unknown[] <= 0'))),
      }),
    })['~standard'],
  },
})

export const putOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: RuleSchema }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) })['~standard'],
  },
})
