import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const projectsHandler = new Hono()
  .post(
    '/projects/:idOrName/transfer-request',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The ID or name of the project to transfer.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        callbackUrl: Type.Optional(
          Type.String({
            description: 'The URL to send a webhook to when the transfer is accepted.',
          }),
        ),
        callbackSecret: Type.Optional(
          Type.String({
            description: 'The secret to use to sign the webhook payload with HMAC-SHA256.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/transfer-request/:code',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ description: 'The code of the project transfer request.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          newProjectName: Type.Optional(
            Type.String({
              maxLength: 100,
              description: 'The desired name for the project',
              examples: ['a-project-name'],
            }),
          ),
          paidFeatures: Type.Optional(
            Type.Object(
              {
                concurrentBuilds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                passwordProtection: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                previewDeploymentSuffix: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
              },
              { additionalProperties: false },
            ),
          ),
          acceptedPolicies: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Object(
                {
                  eula: Type.String({ format: 'date-time' }),
                  privacy: Type.String({ format: 'date-time' }),
                },
                { additionalProperties: Type.String({ format: 'date-time' }) },
              ),
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
