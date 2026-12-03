import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const userHandler = new Hono()
  .get('/user/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/user/me/notification-settings/org/:orgId',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/me/notification-settings/org/:orgId',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          'new-issues-remediations': Type.Optional(
            Type.Object({
              enabled: Type.Boolean({ description: 'Whether notifications should be sent' }),
              issueSeverity: Type.Union([Type.Literal('all'), Type.Literal('high')], {
                description:
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
              issueType: Type.Union(
                [
                  Type.Literal('all'),
                  Type.Literal('vuln'),
                  Type.Literal('license'),
                  Type.Literal('none'),
                ],
                {
                  description:
                    'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                },
              ),
            }),
          ),
          'project-imported': Type.Optional(
            Type.Object({
              enabled: Type.Boolean({ description: 'Whether notifications should be sent' }),
            }),
          ),
          'test-limit': Type.Optional(
            Type.Object({
              enabled: Type.Boolean({ description: 'Whether notifications should be sent' }),
            }),
          ),
          'weekly-report': Type.Optional(
            Type.Object({
              enabled: Type.Boolean({ description: 'Whether notifications should be sent' }),
            }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/me/notification-settings/org/:orgId/project/:projectId',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/me/notification-settings/org/:orgId/project/:projectId',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          'new-issues-remediations': Type.Optional(
            Type.Object({
              enabled: Type.Boolean({ description: 'Whether notifications should be sent' }),
              issueSeverity: Type.Union([Type.Literal('all'), Type.Literal('high')], {
                description:
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
              issueType: Type.Union(
                [
                  Type.Literal('all'),
                  Type.Literal('vuln'),
                  Type.Literal('license'),
                  Type.Literal('none'),
                ],
                {
                  description:
                    'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                },
              ),
            }),
          ),
        },
        {
          examples: [
            {
              'new-issues-remediations': {
                enabled: true,
                issueSeverity: 'high',
                issueType: 'vuln',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/:userId', tbValidator('param', Type.Object({ userId: Type.String() })), (c) => { throw new Error('Not implemented') })
