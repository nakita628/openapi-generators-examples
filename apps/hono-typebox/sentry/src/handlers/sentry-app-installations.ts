import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const sentryAppInstallationsHandler = new Hono()
  .post(
    '/sentry-app-installations/:uuid/external-issue-actions/',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        expectedExternalIssueUrl: Type.Optional(Type.String({ format: 'uri', minLength: 1 })),
      }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sentry-app-installations/:uuid/external-requests/',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sentry-app-installations/:uuid/external-issues/',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sentry-app-installations/:uuid/external-issues/:external_issue_id/',
    tbValidator('param', Type.Object({ uuid: Type.String(), external_issue_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
