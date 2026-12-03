import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.object({
                  id: v.pipe(v.string(), v.description('ID of the external issue link')),
                  issueId: v.pipe(v.string(), v.description('ID of the Sentry issue')),
                  serviceType: v.pipe(
                    v.string(),
                    v.description('Slug of the custom integration that created the external issue'),
                  ),
                  displayName: v.pipe(
                    v.string(),
                    v.description('Display name of the external issue, such as ABC-123'),
                  ),
                  webUrl: v.pipe(v.string(), v.description('URL of the external issue')),
                }),
              ),
            },
          },
          description: '',
        },
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  id: v.pipe(v.string(), v.description('ID of the external issue link')),
                  issueId: v.pipe(v.string(), v.description('ID of the Sentry issue')),
                  serviceType: v.pipe(
                    v.string(),
                    v.description('Slug of the custom integration that created the external issue'),
                  ),
                  displayName: v.pipe(
                    v.string(),
                    v.description('Display name of the external issue, such as ABC-123'),
                  ),
                  webUrl: v.pipe(v.string(), v.description('URL of the external issue')),
                }),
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
    validator('param', v.object({ uuid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({ expectedExternalIssueUrl: v.pipe(v.string(), v.url(), v.minCodePoints(1)) }),
      ),
    ),
    validator(
      'json',
      v.looseObject({
        groupId: v.pipe(v.string(), v.description('The numeric Sentry issue ID.')),
        action: v.pipe(
          v.picklist(['link', 'create']),
          v.description('The action to perform: `link` or `create`.'),
        ),
        uri: v.pipe(
          v.string(),
          v.description("The relative callback URI from the app's issue-link form."),
        ),
      }),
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
                v.object({
                  choices: v.pipe(
                    v.array(v.array(v.string())),
                    v.description(
                      'Select options returned by the installed app. Each choice is a `[value, label]` pair',
                    ),
                  ),
                  defaultValue: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Value of the option to select by default, if the app returned one',
                      ),
                    ),
                  ),
                }),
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
    validator('param', v.object({ uuid: v.string() })),
    validator(
      'query',
      v.object({
        uri: v.pipe(v.string(), v.minCodePoints(1)),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        dependentData: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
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
                v.object({
                  id: v.pipe(v.string(), v.description('ID of the external issue link')),
                  issueId: v.pipe(v.string(), v.description('ID of the Sentry issue')),
                  serviceType: v.pipe(
                    v.string(),
                    v.description('Slug of the custom integration that created the external issue'),
                  ),
                  displayName: v.pipe(
                    v.string(),
                    v.description('Display name of the external issue, such as ABC-123'),
                  ),
                  webUrl: v.pipe(v.string(), v.description('URL of the external issue')),
                }),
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
    validator('param', v.object({ uuid: v.string() })),
    validator(
      'json',
      v.object({
        issueId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the Sentry issue to link the external issue to.'),
        ),
        webUrl: v.pipe(
          v.string(),
          v.description('The URL of the external service to link the issue to.'),
        ),
        project: v.pipe(v.string(), v.description("The external service's project.")),
        identifier: v.pipe(v.string(), v.description('A unique identifier of the external issue.')),
      }),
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
    validator('param', v.object({ uuid: v.string(), external_issue_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
