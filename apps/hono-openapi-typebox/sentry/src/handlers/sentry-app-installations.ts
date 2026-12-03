import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const sentryAppInstallationsHandler = new Hono()
  .post(
    '/sentry-app-installations/:uuid/external-issue-actions/',
    describeRoute({
      operationId: 'executeSentryAppInstallationExternalIssueAction',
      description:
        "**Experimental:** This API is under active development and may change.\n\nInvoke the installed app's issue-link callback and store the returned association.\nSubmit the app-specific form fields alongside `groupId`, `action`, and `uri`.\nThe installation UUID, form fields, and `uri` come from the organization's\n`issue-link` Sentry App components.\n\nFor `action=link`, the optional `expectedExternalIssueUrl` query parameter\nrequires an exact canonical `webUrl` match. An existing matching link is\nreturned with HTTP 200 without calling the App; a different link\nreturns 409. The callback must also return this URL before a new link is\nsaved. Callback effects cannot be rolled back if its response conflicts.\nA new association returns HTTP 201. Omitting the parameter preserves the\nApp's existing replacement behavior and HTTP 200 response.",
      summary: 'Create or Link an External Issue Through a Sentry App',
      tags: ['Integration'],
      security: [{ auth_token: ['event:admin', 'event:write'] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({ description: 'ID of the external issue link' }),
                    issueId: Type.String({ description: 'ID of the Sentry issue' }),
                    serviceType: Type.String({
                      description: 'Slug of the custom integration that created the external issue',
                    }),
                    displayName: Type.String({
                      description: 'Display name of the external issue, such as ABC-123',
                    }),
                    webUrl: Type.String({ description: 'URL of the external issue' }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({ description: 'ID of the external issue link' }),
                    issueId: Type.String({ description: 'ID of the Sentry issue' }),
                    serviceType: Type.String({
                      description: 'Slug of the custom integration that created the external issue',
                    }),
                    displayName: Type.String({
                      description: 'Display name of the external issue, such as ABC-123',
                    }),
                    webUrl: Type.String({ description: 'URL of the external issue' }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '409': { description: 'Conflict' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expectedExternalIssueUrl: Type.Optional(Type.String({ format: 'uri', minLength: 1 })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          groupId: Type.String({ description: 'The numeric Sentry issue ID.' }),
          action: Type.Union([Type.Literal('link'), Type.Literal('create')], {
            description: 'The action to perform: `link` or `create`.',
          }),
          uri: Type.String({
            description: "The relative callback URI from the app's issue-link form.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sentry-app-installations/:uuid/external-requests/',
    describeRoute({
      operationId: 'getSentryAppInstallationExternalRequestOptions',
      description:
        '**Experimental:** This API is under active development and may change.\n\nRequest select options from the installed app. Each choice contains its value followed by its label.',
      summary: "Retrieve a Sentry App's Select Field Options",
      tags: ['Integration'],
      security: [{ auth_token: ['org:admin', 'org:integrations', 'org:read', 'org:write'] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    choices: Type.Array(Type.Array(Type.String()), {
                      description:
                        'Select options returned by the installed app. Each choice is a `[value, label]` pair',
                    }),
                    defaultValue: Type.Optional(
                      Type.String({
                        description:
                          'Value of the option to select by default, if the app returned one',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          uri: Type.String({ minLength: 1 }),
          projectId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ minLength: 1 })),
          dependentData: Type.Optional(Type.String({ minLength: 1 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sentry-app-installations/:uuid/external-issues/',
    describeRoute({
      tags: ['Integration'],
      description: 'Create or update an external issue from an integration platform integration.',
      operationId: 'Create or update an External Issue',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({ description: 'ID of the external issue link' }),
                    issueId: Type.String({ description: 'ID of the Sentry issue' }),
                    serviceType: Type.String({
                      description: 'Slug of the custom integration that created the external issue',
                    }),
                    displayName: Type.String({
                      description: 'Display name of the external issue, such as ABC-123',
                    }),
                    webUrl: Type.String({ description: 'URL of the external issue' }),
                  }),
                ),
              ),
              example: {
                id: '1',
                issueId: '1',
                serviceType: 'testing',
                displayName: 'ExternalProj#issue-1',
                webUrl: 'https://somerandom.io/project/issue-id',
              },
            },
          },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      security: [{ auth_token: ['event:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          issueId: Type.Integer({
            description: 'The ID of the Sentry issue to link the external issue to.',
          }),
          webUrl: Type.String({
            description: 'The URL of the external service to link the issue to.',
          }),
          project: Type.String({ description: "The external service's project." }),
          identifier: Type.String({ description: 'A unique identifier of the external issue.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sentry-app-installations/:uuid/external-issues/:external_issue_id/',
    describeRoute({
      tags: ['Integration'],
      description: 'Delete an external issue.',
      operationId: 'Delete an External Issue',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Forbidden' },
        '404': { description: 'External issue not found' },
        '409': { description: 'This issue link is being updated. Try again.' },
      },
      security: [{ auth_token: ['event:write', 'event:admin'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ uuid: Type.String(), external_issue_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
