import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const parametersRouter = t.router({
  getParameters: t.procedure
    .output(
      type({
        action: type("'listParameters'").describe('The id of the action'),
        data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putParameters: t.procedure
    .input(ParameterSchema)
    .output(
      type({
        action: type("'createParameter'").describe('The id of the action'),
        data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
        id: type('string').describe('Id of the parameter'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getParametersParameterId: t.procedure
    .input(type({ parameterId: 'string' }))
    .output(
      type({
        action: type("'parameterDetails'").describe('The id of the action'),
        data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
        id: type('string').describe('Id of the parameter'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postParametersParameterId: t.procedure
    .input(type({ parameterId: 'string' }))
    .output(
      type({
        action: type("'updateParameter'").describe('The id of the action'),
        data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
        id: type('string').describe('Id of the parameter'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteParametersParameterId: t.procedure
    .input(type({ parameterId: 'string' }))
    .output(
      type({
        action: type("'deleteParameter'").describe('The id of the action'),
        data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
        id: type('string').describe('Id of the parameter'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
