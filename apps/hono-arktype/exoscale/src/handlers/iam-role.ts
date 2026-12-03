import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LabelsSchema, IamPolicySchema, IamAssumeRolePolicySchema } from '../components'

export const iamRoleHandler = new Hono()
  .post(
    '/iam-role/:id/assume',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        ttl: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe(
            'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/iam-role/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/iam-role/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('IAM Role description'),
        'permissions?': type("'bypass-governance-retention' | 'reset-iam-organization-policy'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('IAM Role permissions'),
        'labels?': LabelsSchema.describe('IAM Role labels'),
        'max-session-ttl?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Maximum TTL requester is allowed to ask for when assuming a role'),
        'assume-role-policy?': IamAssumeRolePolicySchema.describe('IAM Assume role policy'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/iam-role/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/iam-role/:id:policy',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', IamPolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/iam-role', (c) => { throw new Error('Not implemented') })
  .post(
    '/iam-role',
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
          .describe('IAM Role name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('IAM Role description'),
        'permissions?': type("'bypass-governance-retention' | 'reset-iam-organization-policy'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('IAM Role permissions'),
        'editable?': type('boolean').describe(
          'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
        ),
        'labels?': LabelsSchema.describe('IAM Role labels'),
        'policy?': IamPolicySchema.describe('IAM Role policy'),
        'assume-role-policy?': IamAssumeRolePolicySchema.describe('IAM Assume role policy'),
        'max-session-ttl?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Maximum TTL requester is allowed to ask for when assuming a role'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
