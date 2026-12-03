import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const userHandler = new Hono()
  .get(
    '/user/me',
    describeRoute({
      description: '',
      operationId: 'Get My Details',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { response: { value: { email: '', id: '', orgs: [], username: '' } } },
              schema: resolver(
                z.object({
                  email: z.string().meta({ description: 'The email of the user.' }).exactOptional(),
                  id: z.string().meta({ description: 'The id of the user.' }).exactOptional(),
                  orgs: z
                    .any()
                    .meta({ description: 'The organizations that the user belongs to.' })
                    .exactOptional(),
                  username: z
                    .string()
                    .meta({ description: 'The username of the user.' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '401': {
          content: { 'application/json; charset=utf-8': { examples: { response: { value: {} } } } },
          description: '`API_KEY` is invalid.',
          headers: {},
        },
      },
      summary: 'Get My Details',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/me/notification-settings/org/:orgId',
    describeRoute({
      description: '',
      operationId: 'Get organization notification settings',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    'new-issues-remediations': {
                      enabled: true,
                      inherited: false,
                      issueSeverity: 'high',
                      issueType: 'vuln',
                    },
                    'project-imported': { enabled: true, inherited: false },
                    'test-limit': { enabled: true, inherited: false },
                    'weekly-report': { enabled: true, inherited: false },
                  },
                },
              },
              schema: resolver(
                z.object({
                  'new-issues-remediations': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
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
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  'test-limit': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  'weekly-report': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get organization notification settings',
      tags: ['Users'],
    }),
    validator('param', z.object({ orgId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/me/notification-settings/org/:orgId',
    describeRoute({
      description: '',
      operationId: 'Modify organization notification settings',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    'new-issues-remediations': {
                      enabled: true,
                      inherited: false,
                      issueSeverity: 'high',
                      issueType: 'vuln',
                    },
                    'project-imported': { enabled: true, inherited: false },
                    'test-limit': { enabled: true, inherited: false },
                    'weekly-report': { enabled: true, inherited: false },
                  },
                },
              },
              schema: resolver(
                z.object({
                  'new-issues-remediations': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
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
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  'test-limit': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  'weekly-report': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Modify organization notification settings',
      tags: ['Users'],
    }),
    validator('param', z.object({ orgId: z.string() })),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'Get project notification settings',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    'new-issues-remediations': {
                      enabled: true,
                      inherited: false,
                      issueSeverity: 'high',
                      issueType: 'vuln',
                    },
                    'project-imported': { enabled: true, inherited: false },
                    'test-limit': { enabled: true, inherited: false },
                    'weekly-report': { enabled: true, inherited: false },
                  },
                },
              },
              schema: resolver(
                z.object({
                  'new-issues-remediations': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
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
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  'test-limit': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  'weekly-report': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get project notification settings',
      tags: ['Users'],
    }),
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/me/notification-settings/org/:orgId/project/:projectId',
    describeRoute({
      description: '',
      operationId: 'Modify project notification settings',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Modify project notification settings',
      tags: ['Users'],
    }),
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    validator(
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
  .get(
    '/user/:userId',
    describeRoute({
      description: '',
      operationId: 'Get User Details',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { response: { value: { email: '', id: '', name: '', username: '' } } },
              schema: resolver(
                z.object({
                  email: z.string().meta({ description: 'The email of the user.' }).exactOptional(),
                  id: z.string().meta({ description: 'The id of the user.' }).exactOptional(),
                  name: z.string().meta({ description: 'The name of the user.' }).exactOptional(),
                  username: z
                    .string()
                    .meta({ description: 'The username of the user.' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '400': {
          content: { 'application/json; charset=utf-8': { examples: { response: { value: {} } } } },
          description: 'The provided `id` is not in a valid format.',
          headers: {},
        },
        '401': {
          content: { 'application/json; charset=utf-8': { examples: { response: { value: {} } } } },
          description: '`API_KEY` is invalid.',
          headers: {},
        },
        '404': {
          content: { 'application/json; charset=utf-8': { examples: { response: { value: {} } } } },
          description:
            'The requested user could not be found or caller does not have sufficient permissions.',
          headers: {},
        },
      },
      summary: 'Get User Details',
      tags: ['Users'],
    }),
    validator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
