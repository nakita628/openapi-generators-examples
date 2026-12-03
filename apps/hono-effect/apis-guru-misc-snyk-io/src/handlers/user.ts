import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const userHandler = new Hono()
  .get('/user/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/user/me/notification-settings/org/:orgId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/me/notification-settings/org/:orgId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'new-issues-remediations': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              issueSeverity: Schema.Literals(['all', 'high']).annotate({
                description:
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
              issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
                description:
                  'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
            }),
          ),
          'project-imported': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
            }),
          ),
          'test-limit': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
            }),
          ),
          'weekly-report': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/me/notification-settings/org/:orgId/project/:projectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'new-issues-remediations': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              issueSeverity: Schema.Literals(['all', 'high']).annotate({
                description:
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
              issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
                description:
                  'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
  .get(
    '/user/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
