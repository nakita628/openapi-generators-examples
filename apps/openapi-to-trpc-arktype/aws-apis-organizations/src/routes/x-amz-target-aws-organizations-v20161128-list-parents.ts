import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChildIdSchema, ListParentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListParentsRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListParents: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ChildId: type(ChildIdSchema).and(
          type('unknown').describe(
            '<p>The unique identifier (ID) of the OU or account whose parent containers you want to list. Don\'t specify a root.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a child ID string requires one of the following:</p> <ul> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(ListParentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
