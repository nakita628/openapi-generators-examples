import { Elysia } from 'elysia'
import {
  AnalysisSchema,
  CodeReviewSchema,
  CodereviewAlertsSchema,
  CodereviewLanguagesSchema,
  LanguageStatsSchema,
  OperationSchema,
  ProjectSchema,
  QuerySchema,
  QueryPropertiesSchema,
  QueryjobSchema,
  QueryjobStatsSchema,
  UploadSessionSchema,
} from '../../components/schemas'
import { CodereviewsModel } from './model'

export const codereviews = new Elysia()
  .model({
    Analysis: AnalysisSchema,
    CodeReview: CodeReviewSchema,
    CodereviewAlerts: CodereviewAlertsSchema,
    CodereviewLanguages: CodereviewLanguagesSchema,
    LanguageStats: LanguageStatsSchema,
    Operation: OperationSchema,
    Project: ProjectSchema,
    Query: QuerySchema,
    QueryProperties: QueryPropertiesSchema,
    Queryjob: QueryjobSchema,
    QueryjobStats: QueryjobStatsSchema,
    UploadSession: UploadSessionSchema,
  })
  .post('/codereviews/:project-id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CodereviewsModel.requestReviewParams,
    query: CodereviewsModel.requestReviewQuery,
    body: CodereviewsModel.requestReviewBody,
    response: { 202: 'Operation' },
    detail: {
      tags: ['Code reviews'],
      summary: 'Run code review for a patch',
      description:
        "Trigger the code review of a patch. This is available for projects with Git repositories.\n\nYour request must include:\n\n  * Identifier for the base commit\n  * Patch generated using `git diff --binary` (see [git diff](https://git-scm.com/docs/git-diff))\n  * Header `Content-Type: application/octet-stream`\n  * For both LGTM.com and LGTM Enterprise, an access token with the `codereviews:write` scope\n\nNote that if you make a request using Curl, you'll also need to add `--data-binary` to the request to ensure that the patch you supply in the body is sent with newlines unchanged.\nYou can track the progress of the review using the task result URL returned on creation of the task, or by calling the `/operations` endpoint with the operations identifier returned by the request. For more information, see [Get operation status](https://lgtm.com/help/lgtm/api/api-v1#opIdgetOperation). Alternatively, if you supply a callback URL you'll get a post-back automatically on completion of the review.\n\nWhen the review is complete, you can access the results using the task result URL.\n",
      operationId: 'requestReview',
      security: [{ 'access-token': [] }],
    },
  })
  .get('/codereviews/:review-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CodereviewsModel.getCodeReviewParams,
    response: { 200: CodereviewsModel.getCodeReviewResponse200 },
    detail: {
      tags: ['Code reviews'],
      summary: 'Get results of code review',
      description:
        "Get the results of a code review using the review identifier for the task.\n\nWhen you request a code review, the response includes a task result URL of the form: `/codereviews/{review-id}`.\n\nThis endpoint reports the results of a complete code review, or the status of a review  that's still in progress.\n",
      operationId: 'getCodeReview',
      security: [{ 'access-token': [] }],
    },
  })
