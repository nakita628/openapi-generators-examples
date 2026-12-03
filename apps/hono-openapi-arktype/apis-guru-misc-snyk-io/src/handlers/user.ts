import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'email?': type('string').describe('The email of the user.'),
                  'id?': type('string').describe('The id of the user.'),
                  'orgs?': type('unknown').describe('The organizations that the user belongs to.'),
                  'username?': type('string').describe('The username of the user.'),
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
                type({
                  'new-issues-remediations?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                    issueSeverity: type("'all' | 'high'").describe(
                      'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                    ),
                    issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
                      'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                    ),
                  }),
                  'project-imported?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                  }),
                  'test-limit?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                  }),
                  'weekly-report?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                  }),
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
    validator('param', type({ orgId: 'string' })),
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
                type({
                  'new-issues-remediations?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                    issueSeverity: type("'all' | 'high'").describe(
                      'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                    ),
                    issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
                      'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                    ),
                  }),
                  'project-imported?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                  }),
                  'test-limit?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                  }),
                  'weekly-report?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                  }),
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
    validator('param', type({ orgId: 'string' })),
    validator(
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
                type({
                  'new-issues-remediations?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                    issueSeverity: type("'all' | 'high'").describe(
                      'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                    ),
                    issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
                      'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                    ),
                  }),
                  'project-imported?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                  }),
                  'test-limit?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                  }),
                  'weekly-report?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                  }),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
    validator(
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
                type({
                  'email?': type('string').describe('The email of the user.'),
                  'id?': type('string').describe('The id of the user.'),
                  'name?': type('string').describe('The name of the user.'),
                  'username?': type('string').describe('The username of the user.'),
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
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
