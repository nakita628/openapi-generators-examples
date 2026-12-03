import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413OverridePullRequestApprovalRulesHandler } from '../routes'

export const xAmzTargetCodeCommit20150413OverridePullRequestApprovalRulesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules',
  postXAmzTargetCodeCommit20150413OverridePullRequestApprovalRulesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
