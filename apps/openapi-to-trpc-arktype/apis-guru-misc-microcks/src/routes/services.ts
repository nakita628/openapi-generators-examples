import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CounterSchema,
  LabelsMapSchema,
  ParameterConstraintSchema,
  ServiceSchema,
  ServiceViewSchema,
} from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure
    .input(type({ 'page?': 'number.integer', 'size?': 'number.integer' }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCount: t.procedure.output(CounterSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesLabels: t.procedure.output(LabelsMapSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesSearch: t.procedure
    .input(type({ queryMap: type({ '[string]': 'string' }) }))
    .output(type(ServiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesId: t.procedure
    .input(type({ id: 'string', 'messages?': 'boolean' }))
    .output(type(ServiceSchema).or(ServiceViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServicesIdMetadata: t.procedure
    .input(
      type({
        id: 'string',
        'annotations?': type({ '[string]': 'string' }).describe('Annotations of attached object'),
        createdOn: type('number.integer').describe('Creation date of attached object'),
        'labels?': type({ '[string]': 'string' }).describe('Labels put on attached object'),
        lastUpdate: type('number.integer').describe('Last update of attached object'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdOperation: t.procedure
    .input(
      type({
        id: 'string',
        operationName: 'string',
        'defaultDelay?': type('number.integer').describe(
          'Default delay in milliseconds to apply to mock responses on this operation',
        ),
        'dispatcher?': type('string').describe('Type of dispatcher to apply for this operation'),
        'dispatcherRules?': type('string').describe('Rules of dispatcher for this operation'),
        'parameterConstraints?': type(ParameterConstraintSchema)
          .array()
          .describe('Constraints that may apply to incoming parameters on this operation'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
