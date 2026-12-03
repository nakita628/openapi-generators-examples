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

export const projectsHandler = new Hono()
  .post(
    '/projects/:idOrName/transfer-request',
    describeRoute({
      description:
        'Initiates a project transfer request from one team to another. <br/> Returns a `code` that remains valid for 24 hours and can be used to accept the transfer request by another team using the `PUT /projects/transfer-request/:code` endpoint. <br/> Users can also accept the project transfer request using the claim URL: `https://vercel.com/claim-deployment?code=<code>&returnUrl=<returnUrl>`. <br/> The `code` parameter specifies the project transfer request code generated using this endpoint. <br/> The `returnUrl` parameter redirects users to a specific page of the application if the claim URL is invalid or expired.',
      operationId: 'createProjectTransferRequest',
      security: [{ bearerToken: [] }],
      summary: 'Create project transfer request',
      tags: ['projects'],
      responses: {
        '200': {
          description: 'The project transfer request has been initiated successfully.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.String({
                      description: 'Code that can be used to accept the project transfer request.',
                      examples: ['f99cc49a-602e-4786-a748-762dfb205880'],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({ description: 'The ID or name of the project to transfer.' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/transfer-request/:code',
    describeRoute({
      description:
        'Accept a project transfer request initated by another team. <br/> The `code` is generated using the `POST /projects/:idOrName/transfer-request` endpoint.',
      operationId: 'acceptProjectTransferRequest',
      security: [{ bearerToken: [] }],
      summary: 'Accept project transfer request',
      tags: ['projects'],
      responses: {
        '202': {
          description: 'The project has been transferred successfully.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    partnerCalls: Type.Array(
                      Type.Object({
                        installationId: Type.String(),
                        resourceIds: Type.Array(Type.String()),
                        result: Type.Object({
                          code: Type.Optional(Type.String()),
                          error: Type.Optional(Type.Object({})),
                          status: Type.Union([Type.Literal('errored'), Type.Literal('fulfilled')]),
                        }),
                      }),
                    ),
                    projectName: Type.String(),
                    resourceTransferErrors: Type.Array(Type.Object({})),
                    transferredStoreIds: Type.Array(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          code: Type.String({ description: 'The code of the project transfer request.' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
