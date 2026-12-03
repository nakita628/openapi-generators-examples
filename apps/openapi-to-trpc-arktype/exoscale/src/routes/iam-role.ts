import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IamAssumeRolePolicySchema,
  IamPolicySchema,
  IamRoleSchema,
  IamServicePolicySchema,
  LabelsSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const iamRoleRouter = t.router({
  postIamRoleIdAssume: t.procedure
    .input(
      type({
        id: 'string.uuid',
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
    )
    .output(
      type({
        'key?': 'string',
        'name?': 'string',
        'org-id?': 'string',
        'role-id?': 'string',
        'secret?': 'string',
        'expires-at?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIamRoleId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(IamRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIamRoleId: t.procedure
    .input(
      type({
        id: 'string.uuid',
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
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIamRoleId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIamRoleIdPolicy: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'default-service-strategy': type("'allow' | 'deny'").describe(
          'IAM default service strategy',
        ),
        services: type({ '[string]': IamServicePolicySchema }).describe('IAM services'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIamRole: t.procedure.output(type({ 'iam-roles?': type(IamRoleSchema).array() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIamRole: t.procedure
    .input(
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
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
