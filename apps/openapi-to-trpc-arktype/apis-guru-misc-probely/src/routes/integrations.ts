import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IntegrationsSchema,
  JiraIssuePrioritySchema,
  JiraIssueStatusSchema,
  JiraIssueTypeSchema,
  JiraProjectSchema,
} from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure.output(IntegrationsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIntegrationsJiraCloudProjects: t.procedure
    .output(type(JiraProjectSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypes: t.procedure
    .input(type({ project_id: 'string' }))
    .output(type(JiraIssueTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPriorities: t.procedure
    .input(type({ project_id: 'string', issue_type_id: 'string' }))
    .output(type(JiraIssuePrioritySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatus: t.procedure
    .input(type({ project_id: 'string', issue_type_id: 'string' }))
    .output(type(JiraIssueStatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraServerProjects: t.procedure
    .output(type(JiraProjectSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraServerProjectsProjectIdIssueTypes: t.procedure
    .input(type({ project_id: 'string' }))
    .output(type(JiraIssueTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPriorities: t.procedure
    .input(type({ project_id: 'string', issue_type_id: 'string' }))
    .output(type(JiraIssuePrioritySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatus: t.procedure
    .input(type({ project_id: 'string', issue_type_id: 'string' }))
    .output(type(JiraIssueStatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
