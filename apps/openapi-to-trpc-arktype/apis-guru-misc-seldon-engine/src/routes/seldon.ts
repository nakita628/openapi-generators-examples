import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefaultDataSchema, MetaSchema, SeldonMessageSchema, StatusSchema } from '../components'

const t = initTRPC.create()

export const seldonRouter = t.router({
  postSeldonNamespaceDeploymentApiV10Feedback: t.procedure
    .input(
      type({
        namespace: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
        deployment: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
        'request?': SeldonMessageSchema,
        'response?': SeldonMessageSchema,
        'reward?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'truth?': SeldonMessageSchema,
      }),
    )
    .output(SeldonMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeldonNamespaceDeploymentApiV10Predictions: t.procedure
    .input(
      type({
        namespace: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
        deployment: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
        'binData?': type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
        'data?': DefaultDataSchema,
        'meta?': MetaSchema,
        'status?': StatusSchema,
        'strData?': type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
      }),
    )
    .output(SeldonMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
