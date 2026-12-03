import { Elysia, t } from 'elysia'
import { ActionGetorganizationsaccessreportModel } from './model'

export const actionGetorganizationsaccessreport = new Elysia()
  .get('/#Action=GetOrganizationsAccessReport', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetorganizationsaccessreportModel.GET_GetOrganizationsAccessReportQuery,
    headers: ActionGetorganizationsaccessreportModel.GET_GetOrganizationsAccessReportHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the service last accessed data report for Organizations that was previously generated using the <code> <a>GenerateOrganizationsAccessReport</a> </code> operation. This operation retrieves the status of your report job and the report contents.</p> <p>Depending on the parameters that you passed when you generated the report, the data returned could include different information. For details, see <a>GenerateOrganizationsAccessReport</a>.</p> <p>To call this operation, you must be signed in to the management account in your organization. SCPs must be enabled for your organization root. You must have permissions to perform this operation. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html">Refining permissions using service last accessed data</a> in the <i>IAM User Guide</i>.</p> <p>For each service that principals in an account (root user, IAM users, or IAM roles) could access using SCPs, the operation returns details about the most recent access attempt. If there was no attempt, the service is listed without details about the most recent attempt to access the service. If the operation fails, it returns the reason that it failed.</p> <p>By default, the list is sorted by service namespace.</p>',
      operationId: 'GET_GetOrganizationsAccessReport',
    },
  })
  .post('/#Action=GetOrganizationsAccessReport', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetorganizationsaccessreportModel.POST_GetOrganizationsAccessReportQuery,
    headers: ActionGetorganizationsaccessreportModel.POST_GetOrganizationsAccessReportHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the service last accessed data report for Organizations that was previously generated using the <code> <a>GenerateOrganizationsAccessReport</a> </code> operation. This operation retrieves the status of your report job and the report contents.</p> <p>Depending on the parameters that you passed when you generated the report, the data returned could include different information. For details, see <a>GenerateOrganizationsAccessReport</a>.</p> <p>To call this operation, you must be signed in to the management account in your organization. SCPs must be enabled for your organization root. You must have permissions to perform this operation. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html">Refining permissions using service last accessed data</a> in the <i>IAM User Guide</i>.</p> <p>For each service that principals in an account (root user, IAM users, or IAM roles) could access using SCPs, the operation returns details about the most recent access attempt. If there was no attempt, the service is listed without details about the most recent attempt to access the service. If the operation fails, it returns the reason that it failed.</p> <p>By default, the list is sorted by service namespace.</p>',
      operationId: 'POST_GetOrganizationsAccessReport',
    },
  })
