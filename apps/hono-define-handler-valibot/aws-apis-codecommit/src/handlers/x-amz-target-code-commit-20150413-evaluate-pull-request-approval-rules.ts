import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRulesHandler } from '../routes'

export const xAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRulesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules',
  postXAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRulesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
