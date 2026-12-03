import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The email of the user.' }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The id of the user.' }),
                    ),
                    orgs: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description: 'The organizations that the user belongs to.',
                      }),
                    ),
                    username: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The username of the user.' }),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'new-issues-remediations': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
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
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'test-limit': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'weekly-report': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'new-issues-remediations': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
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
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'test-limit': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'weekly-report': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'new-issues-remediations': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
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
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'test-limit': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'weekly-report': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'Get User Details',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { response: { value: { email: '', id: '', name: '', username: '' } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The email of the user.' }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The id of the user.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The name of the user.' }),
                    ),
                    username: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The username of the user.' }),
                    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
