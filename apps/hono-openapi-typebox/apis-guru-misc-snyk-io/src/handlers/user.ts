import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    email: Type.Optional(Type.String({ description: 'The email of the user.' })),
                    id: Type.Optional(Type.String({ description: 'The id of the user.' })),
                    orgs: Type.Optional(
                      Type.Any({ description: 'The organizations that the user belongs to.' }),
                    ),
                    username: Type.Optional(
                      Type.String({ description: 'The username of the user.' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    'new-issues-remediations': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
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
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'test-limit': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'weekly-report': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    'new-issues-remediations': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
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
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'test-limit': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'weekly-report': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    'new-issues-remediations': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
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
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'test-limit': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'weekly-report': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    email: Type.Optional(Type.String({ description: 'The email of the user.' })),
                    id: Type.Optional(Type.String({ description: 'The id of the user.' })),
                    name: Type.Optional(Type.String({ description: 'The name of the user.' })),
                    username: Type.Optional(
                      Type.String({ description: 'The username of the user.' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
