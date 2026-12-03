import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sentryAppInstallationsHandler = new Hono()
  .post(
    '/sentry-app-installations/:uuid/external-issue-actions/',
    sValidator('param', z.object({ uuid: z.string() })),
    sValidator('query', z.object({ expectedExternalIssueUrl: z.url().min(1).exactOptional() })),
    sValidator(
      'json',
      z.looseObject({
        groupId: z.string().meta({ description: 'The numeric Sentry issue ID.' }),
        action: z
          .enum(['link', 'create'])
          .meta({ description: 'The action to perform: `link` or `create`.' }),
        uri: z
          .string()
          .meta({ description: "The relative callback URI from the app's issue-link form." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sentry-app-installations/:uuid/external-requests/',
    sValidator('param', z.object({ uuid: z.string() })),
    sValidator(
      'query',
      z.object({
        uri: z.string().min(1),
        projectId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        query: z.string().min(1).exactOptional(),
        dependentData: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sentry-app-installations/:uuid/external-issues/',
    sValidator('param', z.object({ uuid: z.string() })),
    sValidator(
      'json',
      z.object({
        issueId: z
          .int()
          .meta({ description: 'The ID of the Sentry issue to link the external issue to.' }),
        webUrl: z
          .string()
          .meta({ description: 'The URL of the external service to link the issue to.' }),
        project: z.string().meta({ description: "The external service's project." }),
        identifier: z.string().meta({ description: 'A unique identifier of the external issue.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sentry-app-installations/:uuid/external-issues/:external_issue_id/',
    sValidator('param', z.object({ uuid: z.string(), external_issue_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
