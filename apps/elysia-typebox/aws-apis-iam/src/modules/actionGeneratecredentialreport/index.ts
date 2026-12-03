import { Elysia, t } from 'elysia'
import { ActionGeneratecredentialreportModel } from './model'

export const actionGeneratecredentialreport = new Elysia()
  .get('/#Action=GenerateCredentialReport', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGeneratecredentialreportModel.GET_GenerateCredentialReportQuery,
    headers: ActionGeneratecredentialreportModel.GET_GenerateCredentialReportHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        ' Generates a credential report for the Amazon Web Services account. For more information about the credential report, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/credential-reports.html">Getting credential reports</a> in the <i>IAM User Guide</i>.',
      operationId: 'GET_GenerateCredentialReport',
    },
  })
  .post('/#Action=GenerateCredentialReport', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGeneratecredentialreportModel.POST_GenerateCredentialReportQuery,
    headers: ActionGeneratecredentialreportModel.POST_GenerateCredentialReportHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        ' Generates a credential report for the Amazon Web Services account. For more information about the credential report, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/credential-reports.html">Getting credential reports</a> in the <i>IAM User Guide</i>.',
      operationId: 'POST_GenerateCredentialReport',
    },
  })
