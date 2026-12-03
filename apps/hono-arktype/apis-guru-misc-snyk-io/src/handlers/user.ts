import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const userHandler = new Hono()
  .get('/user/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/user/me/notification-settings/org/:orgId',
    sValidator('param', type({ orgId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/me/notification-settings/org/:orgId',
    sValidator('param', type({ orgId: 'string' })),
    sValidator(
      'json',
      type({
        'new-issues-remediations?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          issueSeverity: type("'all' | 'high'").describe(
            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
          issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
            'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
        }),
        'project-imported?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
        }),
        'test-limit?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
        }),
        'weekly-report?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/me/notification-settings/org/:orgId/project/:projectId',
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/me/notification-settings/org/:orgId/project/:projectId',
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    sValidator(
      'json',
      type({
        'new-issues-remediations?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          issueSeverity: type("'all' | 'high'").describe(
            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
          issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
            'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/:userId', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
