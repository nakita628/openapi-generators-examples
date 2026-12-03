import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionNameTypeSchema,
  ContextEntrySchema,
  PolicyDocumentTypeSchema,
  ResourceNameTypeSchema,
} from '../components'

const t = initTRPC.create()

export const ActionSimulateCustomPolicyRouter = t.router({
  getActionSimulateCustomPolicy: t.procedure
    .input(
      type({
        PolicyInputList: type(PolicyDocumentTypeSchema).array(),
        'PermissionsBoundaryPolicyInputList?': type(PolicyDocumentTypeSchema).array(),
        ActionNames: type(ActionNameTypeSchema).array(),
        'ResourceArns?': type(ResourceNameTypeSchema).array(),
        'ResourcePolicy?': type('string')
          .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
          ),
        'ResourceOwner?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'CallerArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'ContextEntries?': type(ContextEntrySchema).array(),
        'ResourceHandlingOption?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'MaxItems?': 'number.integer >= 1 & number.integer <= 1000',
        'Marker?': type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
        Action: "'SimulateCustomPolicy'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSimulateCustomPolicy: t.procedure
    .input(
      type({
        'MaxItems?': 'string',
        'Marker?': 'string',
        Action: "'SimulateCustomPolicy'",
        Version: "'2010-05-08'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
