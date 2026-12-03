import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InstanceSchema,
  OperationSchema,
  SecurityGroupResourceSchema,
  SecurityGroupSchema,
} from '../components'

const t = initTRPC.create()

export const securityGroupRouter = t.router({
  deleteSecurityGroupIdRulesRuleId: t.procedure
    .input(type({ id: 'string.uuid', 'rule-id': 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityGroup: t.procedure
    .input(type({ 'visibility?': "'private' | 'public'" }))
    .output(type({ 'security-groups?': type(SecurityGroupSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityGroup: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Security Group name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Security Group description'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityGroupId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SecurityGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityGroupId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecurityGroupIdAttach: t.procedure
    .input(type({ id: 'string.uuid', instance: InstanceSchema.describe('Compute instance') }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityGroupIdRules: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'flow-direction': type("'ingress' | 'egress'").describe('Network flow direction to match'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Security Group rule description'),
        'network?': type('string').describe('CIDR-formatted network allowed'),
        'security-group?': SecurityGroupResourceSchema.describe('Security Group allowed'),
        protocol: type(
          "'tcp' | 'esp' | 'icmp' | 'udp' | 'gre' | 'ah' | 'ipip' | 'icmpv6'",
        ).describe('Network protocol'),
        'icmp?': type({
          'code?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
              .narrow((data, ctx) => data <= 254n || ctx.mustBe('at most 254')),
          ).or('null'),
          'type?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
              .narrow((data, ctx) => data <= 254n || ctx.mustBe('at most 254')),
          ).or('null'),
        }).describe('ICMP details (default: -1 (ANY))'),
        'start-port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('Start port of the range'),
        'end-port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('End port of the range'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecurityGroupIdRemoveSource: t.procedure
    .input(
      type({
        id: 'string.uuid',
        cidr: type('string').describe('CIDR-formatted network to remove'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecurityGroupIdDetach: t.procedure
    .input(type({ id: 'string.uuid', instance: InstanceSchema.describe('Compute instance') }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecurityGroupIdAddSource: t.procedure
    .input(
      type({ id: 'string.uuid', cidr: type('string').describe('CIDR-formatted network to add') }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
