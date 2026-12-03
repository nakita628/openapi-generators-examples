import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const v10Handler = new Hono().post(
  '/v10/projects/:idOrName/env',
  describeRoute({
    description:
      'Create one ore more environment variables for a project by passing its `key`, `value`, `type` and `target` and by specifying the project by either passing the project `id` or `name` in the URL.',
    operationId: 'createProjectEnv',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type(
                type(
                  type({
                    'configurationId?': 'string | null',
                    'createdAt?': 'number',
                    'createdBy?': 'string | null',
                    'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                    'edgeConfigId?': 'string | null',
                    'edgeConfigTokenId?': 'string | null',
                    'gitBranch?': 'string',
                    'id?': 'string',
                    key: 'string',
                    'target?': type(
                      type(
                        "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                      ).array(),
                    ).or(
                      "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                    ),
                    type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                    'updatedAt?': 'number',
                    'updatedBy?': 'string | null',
                    value: 'string',
                  }),
                ).array(),
              ).or(
                type({
                  'configurationId?': 'string | null',
                  'createdAt?': 'number',
                  'createdBy?': 'string | null',
                  'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                  'edgeConfigId?': 'string | null',
                  'edgeConfigTokenId?': 'string | null',
                  'gitBranch?': 'string',
                  'id?': 'string',
                  'key?': 'string',
                  'system?': 'boolean',
                  'target?': type(
                    type(
                      "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                    ).array(),
                  ).or(
                    "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                  ),
                  'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                  'updatedAt?': 'number',
                  'updatedBy?': 'string | null',
                  'value?': 'string',
                }),
              ),
            ),
          },
        },
        description: 'The environment variable was created successfully',
      },
      '201': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                created: type(
                  type({
                    'configurationId?': 'string | null',
                    'createdAt?': 'number',
                    'createdBy?': 'string | null',
                    'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                    'edgeConfigId?': 'string | null',
                    'edgeConfigTokenId?': 'string | null',
                    'gitBranch?': 'string',
                    'id?': 'string',
                    'key?': 'string',
                    'system?': 'boolean',
                    'target?': type(
                      type(
                        "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                      ).array(),
                    ).or(
                      "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                    ),
                    'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                    'updatedAt?': 'number',
                    'updatedBy?': 'string | null',
                    'value?': 'string',
                  }),
                ).or(
                  type(
                    type({
                      'configurationId?': 'string | null',
                      'createdAt?': 'number',
                      'createdBy?': 'string | null',
                      'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                      'edgeConfigId?': 'string | null',
                      'edgeConfigTokenId?': 'string | null',
                      'gitBranch?': 'string',
                      'id?': 'string',
                      'key?': 'string',
                      'system?': 'boolean',
                      'target?': type(
                        type(
                          "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                        ).array(),
                      ).or(
                        "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                      ),
                      'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                      'updatedAt?': 'number',
                      'updatedBy?': 'string | null',
                      'value?': 'string',
                    }),
                  ).array(),
                ),
                failed: type(
                  type({
                    error: type({
                      'action?': 'string',
                      code: 'string',
                      'envVarId?': 'string',
                      'envVarKey?': 'string',
                      'gitBranch?': 'string',
                      'key?': 'string',
                      'link?': 'string',
                      message: 'string',
                      'project?': 'string',
                      'target?': type(
                        type(
                          "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                        ).array(),
                      ).or(
                        "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                      ),
                      'value?': type('string').or(
                        type(
                          "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                        ).array(),
                      ),
                    }),
                  }),
                ).array(),
              }),
            ),
          },
        },
        description: '',
      },
      '400': {
        description:
          'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
      },
      '402': {
        description:
          'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
      },
      '403': {
        description:
          'You do not have permission to access this resource.\nThe environment variable cannot be created because it already exists\nAdditional permissions are required to create production environment variables',
      },
      '404': { description: 'The project could not be found' },
      '409': {
        description:
          'The project is being transfered and creating an environment variable is not possible',
      },
    },
    security: [{ bearerToken: [] }],
    summary: 'Create one or more environment variables',
    tags: ['projects'],
  }),
  validator(
    'param',
    type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
    }),
  ),
  validator('query', type({ 'teamId?': 'string' })),
  validator(
    'json',
    type(
      type({
        'gitBranch?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        )
          .or('null')
          .describe('The git branch of the environment variable'),
        key: type('string').describe('The name of the environment variable'),
        target: type(
          type.enumerated(
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
          ),
        )
          .array()
          .describe('The target environment of the environment variable'),
        type: type("'system' | 'secret' | 'encrypted' | 'plain' | 'sensitive'").describe(
          'The type of environment variable',
        ),
        value: type('string').describe('The value of the environment variable'),
      }),
    ).or(
      type(
        type({
          'gitBranch?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
          )
            .or('null')
            .describe('The git branch of the environment variable'),
          key: type('string').describe('The name of the environment variable'),
          target: type(
            type.enumerated(
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
            ),
          )
            .array()
            .describe('The target environment of the environment variable'),
          type: type("'system' | 'secret' | 'encrypted' | 'plain' | 'sensitive'").describe(
            'The type of environment variable',
          ),
          value: type('string').describe('The value of the environment variable'),
        }),
      ).array(),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
