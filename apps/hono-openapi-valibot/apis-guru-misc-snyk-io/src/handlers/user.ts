import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    email: v.pipe(v.string(), v.description('The email of the user.')),
                    id: v.pipe(v.string(), v.description('The id of the user.')),
                    orgs: v.pipe(
                      v.any(),
                      v.description('The organizations that the user belongs to.'),
                    ),
                    username: v.pipe(v.string(), v.description('The username of the user.')),
                  }),
                ),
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
                v.partial(
                  v.object({
                    'new-issues-remediations': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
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
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                    }),
                    'test-limit': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                    }),
                    'weekly-report': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                    }),
                  }),
                ),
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
    validator('param', v.object({ orgId: v.string() })),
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
                v.partial(
                  v.object({
                    'new-issues-remediations': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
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
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                    }),
                    'test-limit': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                    }),
                    'weekly-report': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                    }),
                  }),
                ),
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
    validator('param', v.object({ orgId: v.string() })),
    validator(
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
                v.partial(
                  v.object({
                    'new-issues-remediations': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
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
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                    }),
                    'test-limit': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                    }),
                    'weekly-report': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                    }),
                  }),
                ),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    validator(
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
                v.partial(
                  v.object({
                    email: v.pipe(v.string(), v.description('The email of the user.')),
                    id: v.pipe(v.string(), v.description('The id of the user.')),
                    name: v.pipe(v.string(), v.description('The name of the user.')),
                    username: v.pipe(v.string(), v.description('The username of the user.')),
                  }),
                ),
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
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
