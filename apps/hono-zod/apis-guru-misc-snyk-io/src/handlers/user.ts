import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userHandler = new Hono()
  .get('/user/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/user/me/notification-settings/org/:orgId',
    sValidator('param', z.object({ orgId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/me/notification-settings/org/:orgId',
    sValidator('param', z.object({ orgId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          'new-issues-remediations': z
            .object({
              enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
              issueSeverity: z
                .enum(['all', 'high'])
                .meta({
                  description:
                    'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                }),
              issueType: z
                .enum(['all', 'vuln', 'license', 'none'])
                .meta({
                  description:
                    'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                }),
            })
            .exactOptional(),
          'project-imported': z
            .object({
              enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            })
            .exactOptional(),
          'test-limit': z
            .object({
              enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            })
            .exactOptional(),
          'weekly-report': z
            .object({
              enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/me/notification-settings/org/:orgId/project/:projectId',
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/me/notification-settings/org/:orgId/project/:projectId',
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          'new-issues-remediations': z
            .object({
              enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
              issueSeverity: z
                .enum(['all', 'high'])
                .meta({
                  description:
                    'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                }),
              issueType: z
                .enum(['all', 'vuln', 'license', 'none'])
                .meta({
                  description:
                    'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                }),
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
