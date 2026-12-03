import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateProjectResultSchema,
  DeleteProjectResultSchema,
  ListProjectsResultSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure
    .input(
      type({
        'maxResults?': type('number.integer').describe(
          ' Maximum number of records to list in a single response. ',
        ),
        'nextToken?': type('string').describe(
          ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
        ),
      }),
    )
    .output(ListProjectsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(
      type({
        'name?': type('string').describe(' Name of the project. '),
        'region?': type('string').describe(
          ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
        ),
        'snapshotId?': type('string').describe(
          ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
        ),
        'contents?': type('string').describe(' Binary file data. '),
      }),
    )
    .output(CreateProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectId: t.procedure
    .input(type({ projectId: type('string').describe(' Unique project identifier. ') }))
    .output(DeleteProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
