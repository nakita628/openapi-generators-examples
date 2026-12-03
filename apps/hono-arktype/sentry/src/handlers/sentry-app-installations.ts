import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sentryAppInstallationsHandler = new Hono()
  .post(
    '/sentry-app-installations/:uuid/external-issue-actions/',
    sValidator('param', type({ uuid: 'string' })),
    sValidator(
      'query',
      type({
        'expectedExternalIssueUrl?': type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        groupId: type('string').describe('The numeric Sentry issue ID.'),
        action: type("'link' | 'create'").describe('The action to perform: `link` or `create`.'),
        uri: type('string').describe("The relative callback URI from the app's issue-link form."),
        '+': 'delete',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sentry-app-installations/:uuid/external-requests/',
    sValidator('param', type({ uuid: 'string' })),
    sValidator(
      'query',
      type({
        uri: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'projectId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'query?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'dependentData?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sentry-app-installations/:uuid/external-issues/',
    sValidator('param', type({ uuid: 'string' })),
    sValidator(
      'json',
      type({
        issueId: type('number.integer').describe(
          'The ID of the Sentry issue to link the external issue to.',
        ),
        webUrl: type('string').describe('The URL of the external service to link the issue to.'),
        project: type('string').describe("The external service's project."),
        identifier: type('string').describe('A unique identifier of the external issue.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sentry-app-installations/:uuid/external-issues/:external_issue_id/',
    sValidator('param', type({ uuid: 'string', external_issue_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
