import { Elysia, t } from 'elysia'
import { ActionEnablereachabilityanalyzerorganizationsharingModel } from './model'

export const actionEnablereachabilityanalyzerorganizationsharing = new Elysia()
  .get('/#Action=EnableReachabilityAnalyzerOrganizationSharing', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionEnablereachabilityanalyzerorganizationsharingModel.GET_EnableReachabilityAnalyzerOrganizationSharingQuery,
    headers:
      ActionEnablereachabilityanalyzerorganizationsharingModel.GET_EnableReachabilityAnalyzerOrganizationSharingHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Establishes a trust relationship between Reachability Analyzer and Organizations. This operation must be performed by the management account for the organization.</p> <p>After you establish a trust relationship, a user in the management account or a delegated administrator account can run a cross-account analysis using resources from the member accounts.</p>',
      operationId: 'GET_EnableReachabilityAnalyzerOrganizationSharing',
    },
  })
  .post('/#Action=EnableReachabilityAnalyzerOrganizationSharing', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionEnablereachabilityanalyzerorganizationsharingModel.POST_EnableReachabilityAnalyzerOrganizationSharingQuery,
    headers:
      ActionEnablereachabilityanalyzerorganizationsharingModel.POST_EnableReachabilityAnalyzerOrganizationSharingHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Establishes a trust relationship between Reachability Analyzer and Organizations. This operation must be performed by the management account for the organization.</p> <p>After you establish a trust relationship, a user in the management account or a delegated administrator account can run a cross-account analysis using resources from the member accounts.</p>',
      operationId: 'POST_EnableReachabilityAnalyzerOrganizationSharing',
    },
  })
