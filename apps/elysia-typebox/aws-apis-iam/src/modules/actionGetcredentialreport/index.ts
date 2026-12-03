import { Elysia, t } from 'elysia'
import { ActionGetcredentialreportModel } from './model'

export const actionGetcredentialreport = new Elysia()
  .get('/#Action=GetCredentialReport', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetcredentialreportModel.GET_GetCredentialReportQuery,
    headers: ActionGetcredentialreportModel.GET_GetCredentialReportHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        ' Retrieves a credential report for the Amazon Web Services account. For more information about the credential report, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/credential-reports.html">Getting credential reports</a> in the <i>IAM User Guide</i>.',
      operationId: 'GET_GetCredentialReport',
    },
  })
  .post('/#Action=GetCredentialReport', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetcredentialreportModel.POST_GetCredentialReportQuery,
    headers: ActionGetcredentialreportModel.POST_GetCredentialReportHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        ' Retrieves a credential report for the Amazon Web Services account. For more information about the credential report, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/credential-reports.html">Getting credential reports</a> in the <i>IAM User Guide</i>.',
      operationId: 'POST_GetCredentialReport',
    },
  })
