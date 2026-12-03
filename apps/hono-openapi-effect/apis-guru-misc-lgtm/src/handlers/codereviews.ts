import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { CodeReviewSchema, OperationSchema } from '../components'

export const codereviewsHandler = new Hono()
  .post(
    '/codereviews/:project-id',
    describeRoute({
      description:
        "Trigger the code review of a patch. This is available for projects with Git repositories.\n\nYour request must include:\n\n  * Identifier for the base commit\n  * Patch generated using `git diff --binary` (see [git diff](https://git-scm.com/docs/git-diff))\n  * Header `Content-Type: application/octet-stream`\n  * For both LGTM.com and LGTM Enterprise, an access token with the `codereviews:write` scope\n\nNote that if you make a request using Curl, you'll also need to add `--data-binary` to the request to ensure that the patch you supply in the body is sent with newlines unchanged.\nYou can track the progress of the review using the task result URL returned on creation of the task, or by calling the `/operations` endpoint with the operations identifier returned by the request. For more information, see [Get operation status](https://lgtm.com/help/lgtm/api/api-v1#opIdgetOperation). Alternatively, if you supply a callback URL you'll get a post-back automatically on completion of the review.\n\nWhen the review is complete, you can access the results using the task result URL.\n",
      operationId: 'requestReview',
      responses: {
        '202': {
          content: {
            'application/json': {
              examples: {
                'requestcode-reviewExample': {
                  $ref: '#/components/examples/requestcode-reviewExample',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OperationSchema)),
            },
          },
          description: 'Accepted. Code review triggered. Tracking data returned.',
        },
      },
      security: [{ 'access-token': [] }],
      summary: 'Run code review for a patch',
      tags: ['Code reviews'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-id': Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          base: Schema.String,
          'external-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          'review-url': Schema.optionalKey(Schema.String),
          'callback-url': Schema.optionalKey(Schema.String),
          'callback-secret': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/codereviews/:review-id',
    describeRoute({
      description:
        "Get the results of a code review using the review identifier for the task.\n\nWhen you request a code review, the response includes a task result URL of the form: `/codereviews/{review-id}`.\n\nThis endpoint reports the results of a complete code review, or the status of a review  that's still in progress.\n",
      operationId: 'getCodeReview',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'code-review': {
                  description: 'A successful code review with 1 fixed alert.',
                  summary: 'A successful code review',
                  value: {
                    id: 'b45e291e7033460949ec986153c5416d22157d3e',
                    languages: [
                      {
                        alerts: [
                          {
                            fixed: 1,
                            new: 0,
                            query: {
                              id: 3717280014,
                              language: 'javascript',
                              name: 'Duplicate switch case',
                              pack: 'com.lgtm/javascript-queries',
                              properties: {
                                id: 'js/duplicate-switch-case',
                                name: 'Duplicate switch case',
                                severity: 'warning',
                                tags: ['maintainability', 'correctness', 'external/cwe/cwe-561'],
                              },
                              url: 'https://lgtm.example.com/rules/3717280014/',
                            },
                          },
                        ],
                        fixed: 1,
                        language: 'javascript',
                        new: 0,
                        status: 'success',
                        'status-message': '1 fixed alert',
                      },
                    ],
                    'results-url':
                      'https://lgtm.example.com/projects/g/yarnpkg/yarn/rev/pr-b45e291e7033460949ec986153c5416d22157d3e',
                    status: 'success',
                    'status-message': 'Analysis succeeded',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CodeReviewSchema))),
            },
          },
          description: 'Success. Requested data returned.',
        },
      },
      security: [{ 'access-token': [] }],
      summary: 'Get results of code review',
      tags: ['Code reviews'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'review-id': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
