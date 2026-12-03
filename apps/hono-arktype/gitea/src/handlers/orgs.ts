import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateHookOptionSchema,
  CreateLabelOptionSchema,
  CreateOrUpdateSecretOptionSchema,
  CreateOrgOptionSchema,
  CreateProjectColumnOptionSchema,
  CreateProjectOptionSchema,
  CreateProjectWorkflowOptionSchema,
  CreateRepoOptionSchema,
  CreateTeamOptionSchema,
  CreateVariableOptionSchema,
  EditActionRunnerOptionSchema,
  EditHookOptionSchema,
  EditLabelOptionSchema,
  EditOrgOptionSchema,
  EditProjectColumnOptionSchema,
  EditProjectOptionSchema,
  EditProjectWorkflowOptionSchema,
  MoveProjectColumnsOptionSchema,
  MoveProjectIssueOptionSchema,
  RenameOrgOptionSchema,
  UpdateUserAvatarOptionSchema,
  UpdateVariableOptionSchema,
} from '../components'

export const orgsHandler = new Hono()
  .get(
    '/orgs',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/orgs', sValidator('json', CreateOrgOptionSchema), (c) => { throw new Error('Not implemented') })
  .get('/orgs/:org', sValidator('param', type({ org: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/orgs/:org', sValidator('param', type({ org: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/orgs/:org',
    sValidator('param', type({ org: 'string' })),
    sValidator('json', EditOrgOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/jobs',
    sValidator('param', type({ org: 'string' })),
    sValidator(
      'query',
      type({
        'status?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/runners',
    sValidator('param', type({ org: 'string' })),
    sValidator(
      'query',
      type({
        'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/actions/runners/registration-token',
    sValidator('param', type({ org: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/runners/:runner_id',
    sValidator('param', type({ org: 'string', runner_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/actions/runners/:runner_id',
    sValidator('param', type({ org: 'string', runner_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/actions/runners/:runner_id',
    sValidator('param', type({ org: 'string', runner_id: 'string' })),
    sValidator('json', EditActionRunnerOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/runs',
    sValidator('param', type({ org: 'string' })),
    sValidator(
      'query',
      type({
        'event?': 'string',
        'branch?': 'string',
        'status?': 'string',
        'actor?': 'string',
        'head_sha?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/secrets',
    sValidator('param', type({ org: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orgs/:org/actions/secrets/:secretname',
    sValidator('param', type({ org: 'string', secretname: 'string' })),
    sValidator('json', CreateOrUpdateSecretOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/actions/secrets/:secretname',
    sValidator('param', type({ org: 'string', secretname: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/variables',
    sValidator('param', type({ org: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/variables/:variablename',
    sValidator('param', type({ org: 'string', variablename: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orgs/:org/actions/variables/:variablename',
    sValidator('param', type({ org: 'string', variablename: 'string' })),
    sValidator('json', UpdateVariableOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/actions/variables/:variablename',
    sValidator('param', type({ org: 'string', variablename: 'string' })),
    sValidator('json', CreateVariableOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/actions/variables/:variablename',
    sValidator('param', type({ org: 'string', variablename: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/activities/feeds',
    sValidator('param', type({ org: 'string' })),
    sValidator(
      'query',
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/avatar',
    sValidator('param', type({ org: 'string' })),
    sValidator('json', UpdateUserAvatarOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/orgs/:org/avatar', sValidator('param', type({ org: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/orgs/:org/blocks',
    sValidator('param', type({ org: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/blocks/:username',
    sValidator('param', type({ org: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orgs/:org/blocks/:username',
    sValidator('param', type({ org: 'string', username: 'string' })),
    sValidator('query', type({ 'note?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/blocks/:username',
    sValidator('param', type({ org: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/hooks',
    sValidator('param', type({ org: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/hooks',
    sValidator('param', type({ org: 'string' })),
    sValidator('json', CreateHookOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/hooks/:id',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/hooks/:id',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/hooks/:id',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', EditHookOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/labels',
    sValidator('param', type({ org: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/labels',
    sValidator('param', type({ org: 'string' })),
    sValidator('json', CreateLabelOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/labels/:id',
    sValidator('param', type({ org: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/labels/:id',
    sValidator('param', type({ org: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/labels/:id',
    sValidator('param', type({ org: 'string', id: 'string' })),
    sValidator('json', EditLabelOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/members',
    sValidator('param', type({ org: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/members/:username',
    sValidator('param', type({ org: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/members/:username',
    sValidator('param', type({ org: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects',
    sValidator('param', type({ org: 'string' })),
    sValidator(
      'query',
      type({
        'state?': "'open' | 'closed' | 'all'",
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects',
    sValidator('param', type({ org: 'string' })),
    sValidator('json', CreateProjectOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/projects/:id',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/projects/:id',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', EditProjectOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/columns',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/columns',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', CreateProjectColumnOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/columns/move',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', MoveProjectColumnsOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/columns/:column_id',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/projects/:id/columns/:column_id',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/projects/:id/columns/:column_id',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', EditProjectColumnOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/columns/:column_id/default',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/columns/:column_id/issues',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/columns/:column_id/issues/:issue_id',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/projects/:id/columns/:column_id/issues/:issue_id',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/issues/:issue_id/move',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', MoveProjectIssueOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/workflows',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/workflows',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', CreateProjectWorkflowOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/projects/:id/workflows/:workflow_id',
    sValidator(
      'param',
      type({
        org: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', EditProjectWorkflowOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/public_members',
    sValidator('param', type({ org: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/public_members/:username',
    sValidator('param', type({ org: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orgs/:org/public_members/:username',
    sValidator('param', type({ org: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/public_members/:username',
    sValidator('param', type({ org: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/rename',
    sValidator('param', type({ org: 'string' })),
    sValidator('json', RenameOrgOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/repos',
    sValidator('param', type({ org: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/repos',
    sValidator('param', type({ org: 'string' })),
    sValidator('json', CreateRepoOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/orgs/:org/repos', sValidator('param', type({ org: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/orgs/:org/teams',
    sValidator('param', type({ org: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/teams',
    sValidator('param', type({ org: 'string' })),
    sValidator('json', CreateTeamOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/teams/search',
    sValidator('param', type({ org: 'string' })),
    sValidator(
      'query',
      type({
        'q?': 'string',
        'include_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
