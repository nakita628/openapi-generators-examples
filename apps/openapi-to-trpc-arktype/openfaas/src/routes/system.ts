import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeleteFunctionRequestSchema,
  FunctionDeploymentSchema,
  FunctionStatusSchema,
  GatewayInfoSchema,
  ListNamespaceResponseSchema,
  PrometheusAlertSchema,
  SecretDescriptionSchema,
  SecretSchema,
} from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  getSystemInfo: t.procedure.output(GatewayInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemAlert: t.procedure.input(PrometheusAlertSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemFunctions: t.procedure.output(type(FunctionStatusSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSystemFunctions: t.procedure.input(FunctionDeploymentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemFunctions: t.procedure.input(FunctionDeploymentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSystemFunctions: t.procedure.input(DeleteFunctionRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemScaleFunctionFunctionName: t.procedure
    .input(
      type({
        functionName: 'string',
        serviceName: type('string').describe('Name of deployed function'),
        namespace: type('string').describe('Namespace the function is deployed to.'),
        replicas: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Number of replicas to scale to'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemFunctionFunctionName: t.procedure
    .input(type({ functionName: 'string', 'namespace?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemSecrets: t.procedure.output(SecretDescriptionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSystemSecrets: t.procedure.input(SecretSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemSecrets: t.procedure.input(SecretSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSystemSecrets: t.procedure.input(SecretDescriptionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemLogs: t.procedure
    .input(
      type({
        name: 'string',
        'namespace?': 'string',
        'instance?': 'string',
        'tail?': 'number.integer',
        'follow?': 'boolean',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemNamespaces: t.procedure.output(ListNamespaceResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
