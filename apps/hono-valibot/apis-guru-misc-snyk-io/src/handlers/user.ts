import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userHandler = new Hono()
  .get('/user/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/user/me/notification-settings/org/:orgId',
    sValidator('param', v.object({ orgId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/me/notification-settings/org/:orgId',
    sValidator('param', v.object({ orgId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            'new-issues-remediations': v.object({
              enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
              issueSeverity: v.pipe(
                v.picklist(['all', 'high']),
                v.description(
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                ),
              ),
              issueType: v.pipe(
                v.picklist(['all', 'vuln', 'license', 'none']),
                v.description(
                  'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                ),
              ),
            }),
            'project-imported': v.object({
              enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            }),
            'test-limit': v.object({
              enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            }),
            'weekly-report': v.object({
              enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            }),
          }),
        ),
        v.metadata({
          examples: [
            {
              'new-issues-remediations': {
                enabled: true,
                issueSeverity: 'high',
                issueType: 'vuln',
              },
              'project-imported': { enabled: true },
              'test-limit': { enabled: true },
              'weekly-report': { enabled: true },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/me/notification-settings/org/:orgId/project/:projectId',
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/me/notification-settings/org/:orgId/project/:projectId',
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            'new-issues-remediations': v.object({
              enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
              issueSeverity: v.pipe(
                v.picklist(['all', 'high']),
                v.description(
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                ),
              ),
              issueType: v.pipe(
                v.picklist(['all', 'vuln', 'license', 'none']),
                v.description(
                  'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                ),
              ),
            }),
          }),
        ),
        v.metadata({
          examples: [
            {
              'new-issues-remediations': {
                enabled: true,
                issueSeverity: 'high',
                issueType: 'vuln',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/:userId', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
