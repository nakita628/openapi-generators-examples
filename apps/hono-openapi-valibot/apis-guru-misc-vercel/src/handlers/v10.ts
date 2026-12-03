import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.union([
                v.array(
                  v.object({
                    configurationId: v.optional(v.nullable(v.string())),
                    createdAt: v.optional(v.number()),
                    createdBy: v.optional(v.nullable(v.string())),
                    decrypted: v.optional(
                      v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
                    ),
                    edgeConfigId: v.optional(v.nullable(v.string())),
                    edgeConfigTokenId: v.optional(v.nullable(v.string())),
                    gitBranch: v.optional(v.string()),
                    id: v.optional(v.string()),
                    key: v.string(),
                    target: v.optional(
                      v.union([
                        v.array(
                          v.picklist([
                            'production',
                            'preview',
                            'development',
                            'preview',
                            'development',
                            'preview',
                            'development',
                          ]),
                        ),
                        v.picklist([
                          'production',
                          'preview',
                          'development',
                          'preview',
                          'development',
                          'preview',
                          'development',
                        ]),
                      ]),
                    ),
                    type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                    updatedAt: v.optional(v.number()),
                    updatedBy: v.optional(v.nullable(v.string())),
                    value: v.string(),
                  }),
                ),
                v.partial(
                  v.object({
                    configurationId: v.nullable(v.string()),
                    createdAt: v.number(),
                    createdBy: v.nullable(v.string()),
                    decrypted: v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
                    edgeConfigId: v.nullable(v.string()),
                    edgeConfigTokenId: v.nullable(v.string()),
                    gitBranch: v.string(),
                    id: v.string(),
                    key: v.string(),
                    system: v.boolean(),
                    target: v.union([
                      v.array(
                        v.picklist([
                          'production',
                          'preview',
                          'development',
                          'preview',
                          'development',
                          'preview',
                          'development',
                        ]),
                      ),
                      v.picklist([
                        'production',
                        'preview',
                        'development',
                        'preview',
                        'development',
                        'preview',
                        'development',
                      ]),
                    ]),
                    type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                    updatedAt: v.number(),
                    updatedBy: v.nullable(v.string()),
                    value: v.string(),
                  }),
                ),
              ]),
            ),
          },
        },
        description: 'The environment variable was created successfully',
      },
      '201': {
        content: {
          'application/json': {
            schema: resolver(
              v.object({
                created: v.union([
                  v.partial(
                    v.object({
                      configurationId: v.nullable(v.string()),
                      createdAt: v.number(),
                      createdBy: v.nullable(v.string()),
                      decrypted: v.pipe(
                        v.boolean(),
                        v.description('Whether `value` is decrypted.'),
                      ),
                      edgeConfigId: v.nullable(v.string()),
                      edgeConfigTokenId: v.nullable(v.string()),
                      gitBranch: v.string(),
                      id: v.string(),
                      key: v.string(),
                      system: v.boolean(),
                      target: v.union([
                        v.array(
                          v.picklist([
                            'production',
                            'preview',
                            'development',
                            'preview',
                            'development',
                            'preview',
                            'development',
                          ]),
                        ),
                        v.picklist([
                          'production',
                          'preview',
                          'development',
                          'preview',
                          'development',
                          'preview',
                          'development',
                        ]),
                      ]),
                      type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                      updatedAt: v.number(),
                      updatedBy: v.nullable(v.string()),
                      value: v.string(),
                    }),
                  ),
                  v.array(
                    v.partial(
                      v.object({
                        configurationId: v.nullable(v.string()),
                        createdAt: v.number(),
                        createdBy: v.nullable(v.string()),
                        decrypted: v.pipe(
                          v.boolean(),
                          v.description('Whether `value` is decrypted.'),
                        ),
                        edgeConfigId: v.nullable(v.string()),
                        edgeConfigTokenId: v.nullable(v.string()),
                        gitBranch: v.string(),
                        id: v.string(),
                        key: v.string(),
                        system: v.boolean(),
                        target: v.union([
                          v.array(
                            v.picklist([
                              'production',
                              'preview',
                              'development',
                              'preview',
                              'development',
                              'preview',
                              'development',
                            ]),
                          ),
                          v.picklist([
                            'production',
                            'preview',
                            'development',
                            'preview',
                            'development',
                            'preview',
                            'development',
                          ]),
                        ]),
                        type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                        updatedAt: v.number(),
                        updatedBy: v.nullable(v.string()),
                        value: v.string(),
                      }),
                    ),
                  ),
                ]),
                failed: v.array(
                  v.object({
                    error: v.object({
                      action: v.optional(v.string()),
                      code: v.string(),
                      envVarId: v.optional(v.string()),
                      envVarKey: v.optional(v.string()),
                      gitBranch: v.optional(v.string()),
                      key: v.optional(v.string()),
                      link: v.optional(v.string()),
                      message: v.string(),
                      project: v.optional(v.string()),
                      target: v.optional(
                        v.union([
                          v.array(
                            v.picklist([
                              'production',
                              'preview',
                              'development',
                              'preview',
                              'development',
                              'preview',
                              'development',
                            ]),
                          ),
                          v.picklist([
                            'production',
                            'preview',
                            'development',
                            'preview',
                            'development',
                            'preview',
                            'development',
                          ]),
                        ]),
                      ),
                      value: v.optional(
                        v.union([
                          v.string(),
                          v.array(
                            v.picklist([
                              'production',
                              'preview',
                              'development',
                              'preview',
                              'development',
                              'preview',
                              'development',
                            ]),
                          ),
                        ]),
                      ),
                    }),
                  }),
                ),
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
    v.object({
      idOrName: v.pipe(
        v.string(),
        v.description('The unique project identifier or the project name'),
        v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
      ),
    }),
  ),
  validator('query', v.partial(v.object({ teamId: v.string() }))),
  validator(
    'json',
    v.union([
      v.object({
        gitBranch: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
            v.description('The git branch of the environment variable'),
            v.metadata({ examples: ['feature-1'] }),
          ),
        ),
        key: v.pipe(
          v.string(),
          v.description('The name of the environment variable'),
          v.metadata({ examples: ['API_URL'] }),
        ),
        target: v.pipe(
          v.array(
            v.picklist([
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
            ]),
          ),
          v.description('The target environment of the environment variable'),
          v.metadata({ examples: [['production', 'preview']] }),
        ),
        type: v.pipe(
          v.picklist(['system', 'secret', 'encrypted', 'plain', 'sensitive']),
          v.description('The type of environment variable'),
          v.metadata({ examples: ['plain'] }),
        ),
        value: v.pipe(
          v.string(),
          v.description('The value of the environment variable'),
          v.metadata({ examples: ['https://api.vercel.com'] }),
        ),
      }),
      v.array(
        v.object({
          gitBranch: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
              v.description('The git branch of the environment variable'),
              v.metadata({ examples: ['feature-1'] }),
            ),
          ),
          key: v.pipe(
            v.string(),
            v.description('The name of the environment variable'),
            v.metadata({ examples: ['API_URL'] }),
          ),
          target: v.pipe(
            v.array(
              v.picklist([
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
              ]),
            ),
            v.description('The target environment of the environment variable'),
            v.metadata({ examples: [['production', 'preview']] }),
          ),
          type: v.pipe(
            v.picklist(['system', 'secret', 'encrypted', 'plain', 'sensitive']),
            v.description('The type of environment variable'),
            v.metadata({ examples: ['plain'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description('The value of the environment variable'),
            v.metadata({ examples: ['https://api.vercel.com'] }),
          ),
        }),
      ),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
