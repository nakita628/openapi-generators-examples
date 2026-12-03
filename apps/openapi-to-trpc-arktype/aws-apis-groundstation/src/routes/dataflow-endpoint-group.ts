import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DataflowEndpointGroupIdResponseSchema,
  EndpointDetailsSchema,
  GetDataflowEndpointGroupResponseSchema,
  ListDataflowEndpointGroupsResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const dataflowEndpointGroupRouter = t.router({
  getDataflowEndpointGroup: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9-\/+_.=]+$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(ListDataflowEndpointGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataflowEndpointGroup: t.procedure
    .input(
      type({
        'contactPostPassDurationSeconds?': type(
          'number.integer >= 120 & number.integer <= 480',
        ).describe(
          'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
        ),
        'contactPrePassDurationSeconds?': type(
          'number.integer >= 120 & number.integer <= 480',
        ).describe(
          'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
        ),
        endpointDetails: type(type(EndpointDetailsSchema).array())
          .and(type('0 <= unknown[] <= 500'))
          .describe('Endpoint details of each endpoint in the dataflow endpoint group.'),
        'tags?': type({ '[string]': StringSchema }).describe('Tags of a dataflow endpoint group.'),
      }),
    )
    .output(DataflowEndpointGroupIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataflowEndpointGroupDataflowEndpointGroupId: t.procedure
    .input(
      type({
        dataflowEndpointGroupId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetDataflowEndpointGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataflowEndpointGroupDataflowEndpointGroupId: t.procedure
    .input(
      type({
        dataflowEndpointGroupId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DataflowEndpointGroupIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
