import { Elysia, t } from 'elysia'
import { ActionGetaccountsummaryModel } from './model'

export const actionGetaccountsummary = new Elysia()
  .get('/#Action=GetAccountSummary', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetaccountsummaryModel.GET_GetAccountSummaryQuery,
    headers: ActionGetaccountsummaryModel.GET_GetAccountSummaryHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves information about IAM entity usage and IAM quotas in the Amazon Web Services account.</p> <p> For information about IAM quotas, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_GetAccountSummary',
    },
  })
  .post('/#Action=GetAccountSummary', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetaccountsummaryModel.POST_GetAccountSummaryQuery,
    headers: ActionGetaccountsummaryModel.POST_GetAccountSummaryHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves information about IAM entity usage and IAM quotas in the Amazon Web Services account.</p> <p> For information about IAM quotas, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_GetAccountSummary',
    },
  })
