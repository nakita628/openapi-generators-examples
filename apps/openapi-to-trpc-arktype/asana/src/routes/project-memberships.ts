import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProjectMembershipNormalResponseSchema } from '../components'

const t = initTRPC.create()

export const projectMembershipsRouter = t.router({
  getProjectMembershipsProjectMembershipGid: t.procedure
    .input(
      type({
        project_membership_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'access_level' | 'member' | 'member.name' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'project' | 'project.name' | 'project.resource_subtype' | 'user' | 'user.name' | 'write_access'",
        ).array(),
      }),
    )
    .output(type({ 'data?': ProjectMembershipNormalResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
