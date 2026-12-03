import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sentryAppInstallationsHandler = new Hono()
  .post(
    '/sentry-app-installations/:uuid/external-issue-actions/',
    sValidator('param', v.object({ uuid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ expectedExternalIssueUrl: v.pipe(v.string(), v.url(), v.minCodePoints(1)) }),
      ),
    ),
    sValidator(
      'json',
      v.looseObject({
        groupId: v.pipe(v.string(), v.description('The numeric Sentry issue ID.')),
        action: v.pipe(
          v.picklist(['link', 'create']),
          v.description('The action to perform: `link` or `create`.'),
        ),
        uri: v.pipe(
          v.string(),
          v.description("The relative callback URI from the app's issue-link form."),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sentry-app-installations/:uuid/external-requests/',
    sValidator('param', v.object({ uuid: v.string() })),
    sValidator(
      'query',
      v.object({
        uri: v.pipe(v.string(), v.minCodePoints(1)),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        dependentData: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sentry-app-installations/:uuid/external-issues/',
    sValidator('param', v.object({ uuid: v.string() })),
    sValidator(
      'json',
      v.object({
        issueId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the Sentry issue to link the external issue to.'),
        ),
        webUrl: v.pipe(
          v.string(),
          v.description('The URL of the external service to link the issue to.'),
        ),
        project: v.pipe(v.string(), v.description("The external service's project.")),
        identifier: v.pipe(v.string(), v.description('A unique identifier of the external issue.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sentry-app-installations/:uuid/external-issues/:external_issue_id/',
    sValidator('param', v.object({ uuid: v.string(), external_issue_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
