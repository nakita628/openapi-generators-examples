import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GroupFilterSchema, ListGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const groupsListRouter = t.router({
  postGroupsList: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'nextToken?': type('string')
          .and(/^[a-zA-Z0-9+\/]*={0,2}$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(GroupFilterSchema)
          .array()
          .describe(
            '<p>Filters, formatted as <a>GroupFilter</a> objects, that you want to apply to a <code>ListGroups</code> operation.</p> <ul> <li> <p> <code>resource-type</code> - Filter the results to include only those of the specified resource types. Specify up to five resource types in the format <code>AWS::<i>ServiceCode</i>::<i>ResourceType</i> </code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>.</p> </li> <li> <p> <code>configuration-type</code> - Filter the results to include only those groups that have the specified configuration types attached. The current supported values are:</p> <ul> <li> <p> <code>AWS::EC2::CapacityReservationPool</code> </p> </li> <li> <p> <code>AWS::EC2::HostManagement</code> </p> </li> </ul> </li> </ul>',
          ),
      }),
    )
    .output(ListGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
