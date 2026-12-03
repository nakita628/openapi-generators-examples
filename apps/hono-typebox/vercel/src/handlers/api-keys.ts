import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiKeysHandler = new Hono()
  .post(
    '/api-keys',
    tbValidator(
      'json',
      Type.Object({
        purpose: Type.String({
          description: "The API key's purpose, which restricts how it can be used.",
        }),
        projectId: Type.Optional(
          Type.String({
            description: 'An optional project to restrict the API key to.',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description: 'An optional name for the API key.',
            examples: ['API Key for App 123'],
          }),
        ),
        expiresAt: Type.Optional(
          Type.Number({
            description: "The API key's expiration, expressed as a UNIX timestamp in milliseconds.",
          }),
        ),
        aiGatewayQuota: Type.Optional(
          Type.Object(
            {
              limitAmount: Type.Number({ minimum: 1, description: 'The quota limit amount.' }),
              includeByokInQuota: Type.Optional(
                Type.Boolean({
                  description: 'Whether to include BYOK (Bring Your Own Key) usage in the quota.',
                  default: false,
                }),
              ),
              refreshPeriod: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('daily'),
                    Type.Literal('weekly'),
                    Type.Literal('monthly'),
                    Type.Literal('none'),
                  ],
                  { description: 'How often the quota refreshes.', default: 'none' },
                ),
              ),
              alertThresholds: Type.Optional(
                Type.Array(Type.Union([Type.Literal(50), Type.Literal(75), Type.Literal(100)]), {
                  description:
                    'Spend percentages (a subset of [50, 75, 100]) at which to send a spend alert.',
                }),
              ),
            },
            { description: 'Optional AI Gateway quota configuration for the API key.' },
          ),
        ),
        metadata: Type.Optional(
          Type.Any({
            description:
              "Optional generic metadata for the API key. The accepted shape depends on the key's `purpose` and is validated on creation; for `ai-gateway` keys this accepts `environment`.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api-keys/:apiKeyID/quota',
    tbValidator(
      'param',
      Type.Object({
        apiKeyID: Type.String({
          description: 'The ID of the API key whose quota should be updated.',
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        limitAmount: Type.Optional(
          Type.Number({
            minimum: 1,
            description: 'The quota limit amount. Required if the quota does not yet exist.',
          }),
        ),
        includeByokInQuota: Type.Optional(
          Type.Boolean({
            description: 'Whether BYOK (Bring Your Own Key) usage counts against the quota.',
          }),
        ),
        refreshPeriod: Type.Optional(
          Type.Union(
            [
              Type.Literal('daily'),
              Type.Literal('weekly'),
              Type.Literal('monthly'),
              Type.Literal('none'),
            ],
            { description: 'How often the quota refreshes.' },
          ),
        ),
        active: Type.Optional(
          Type.Boolean({ description: 'Whether the quota is currently active.' }),
        ),
        archived: Type.Optional(
          Type.Boolean({
            description:
              'Set to true to archive (soft-delete) the quota. The api key itself is unaffected.',
          }),
        ),
        alertThresholds: Type.Optional(
          Type.Array(Type.Union([Type.Literal(50), Type.Literal(75), Type.Literal(100)]), {
            description:
              'Spend percentages (a subset of [50, 75, 100]) at which to send a spend alert. Pass an empty array to disable alerts.',
          }),
        ),
        justification: Type.Optional(
          Type.String({
            description:
              'Why the budget is being changed, up to 500 characters. Recorded in the activity log and audit log drains.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
