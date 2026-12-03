import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.xor([
                z.array(
                  z.object({
                    configurationId: z.string().nullable().exactOptional(),
                    createdAt: z.number().exactOptional(),
                    createdBy: z.string().nullable().exactOptional(),
                    decrypted: z
                      .boolean()
                      .meta({ description: 'Whether `value` is decrypted.' })
                      .exactOptional(),
                    edgeConfigId: z.string().nullable().exactOptional(),
                    edgeConfigTokenId: z.string().nullable().exactOptional(),
                    gitBranch: z.string().exactOptional(),
                    id: z.string().exactOptional(),
                    key: z.string(),
                    target: z
                      .xor([
                        z.array(
                          z.enum([
                            'production',
                            'preview',
                            'development',
                            'preview',
                            'development',
                            'preview',
                            'development',
                          ]),
                        ),
                        z.enum([
                          'production',
                          'preview',
                          'development',
                          'preview',
                          'development',
                          'preview',
                          'development',
                        ]),
                      ])
                      .exactOptional(),
                    type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                    updatedAt: z.number().exactOptional(),
                    updatedBy: z.string().nullable().exactOptional(),
                    value: z.string(),
                  }),
                ),
                z.object({
                  configurationId: z.string().nullable().exactOptional(),
                  createdAt: z.number().exactOptional(),
                  createdBy: z.string().nullable().exactOptional(),
                  decrypted: z
                    .boolean()
                    .meta({ description: 'Whether `value` is decrypted.' })
                    .exactOptional(),
                  edgeConfigId: z.string().nullable().exactOptional(),
                  edgeConfigTokenId: z.string().nullable().exactOptional(),
                  gitBranch: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  key: z.string().exactOptional(),
                  system: z.boolean().exactOptional(),
                  target: z
                    .xor([
                      z.array(
                        z.enum([
                          'production',
                          'preview',
                          'development',
                          'preview',
                          'development',
                          'preview',
                          'development',
                        ]),
                      ),
                      z.enum([
                        'production',
                        'preview',
                        'development',
                        'preview',
                        'development',
                        'preview',
                        'development',
                      ]),
                    ])
                    .exactOptional(),
                  type: z
                    .enum(['secret', 'system', 'encrypted', 'plain', 'sensitive'])
                    .exactOptional(),
                  updatedAt: z.number().exactOptional(),
                  updatedBy: z.string().nullable().exactOptional(),
                  value: z.string().exactOptional(),
                }),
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
              z.object({
                created: z.xor([
                  z.object({
                    configurationId: z.string().nullable().exactOptional(),
                    createdAt: z.number().exactOptional(),
                    createdBy: z.string().nullable().exactOptional(),
                    decrypted: z
                      .boolean()
                      .meta({ description: 'Whether `value` is decrypted.' })
                      .exactOptional(),
                    edgeConfigId: z.string().nullable().exactOptional(),
                    edgeConfigTokenId: z.string().nullable().exactOptional(),
                    gitBranch: z.string().exactOptional(),
                    id: z.string().exactOptional(),
                    key: z.string().exactOptional(),
                    system: z.boolean().exactOptional(),
                    target: z
                      .xor([
                        z.array(
                          z.enum([
                            'production',
                            'preview',
                            'development',
                            'preview',
                            'development',
                            'preview',
                            'development',
                          ]),
                        ),
                        z.enum([
                          'production',
                          'preview',
                          'development',
                          'preview',
                          'development',
                          'preview',
                          'development',
                        ]),
                      ])
                      .exactOptional(),
                    type: z
                      .enum(['secret', 'system', 'encrypted', 'plain', 'sensitive'])
                      .exactOptional(),
                    updatedAt: z.number().exactOptional(),
                    updatedBy: z.string().nullable().exactOptional(),
                    value: z.string().exactOptional(),
                  }),
                  z.array(
                    z.object({
                      configurationId: z.string().nullable().exactOptional(),
                      createdAt: z.number().exactOptional(),
                      createdBy: z.string().nullable().exactOptional(),
                      decrypted: z
                        .boolean()
                        .meta({ description: 'Whether `value` is decrypted.' })
                        .exactOptional(),
                      edgeConfigId: z.string().nullable().exactOptional(),
                      edgeConfigTokenId: z.string().nullable().exactOptional(),
                      gitBranch: z.string().exactOptional(),
                      id: z.string().exactOptional(),
                      key: z.string().exactOptional(),
                      system: z.boolean().exactOptional(),
                      target: z
                        .xor([
                          z.array(
                            z.enum([
                              'production',
                              'preview',
                              'development',
                              'preview',
                              'development',
                              'preview',
                              'development',
                            ]),
                          ),
                          z.enum([
                            'production',
                            'preview',
                            'development',
                            'preview',
                            'development',
                            'preview',
                            'development',
                          ]),
                        ])
                        .exactOptional(),
                      type: z
                        .enum(['secret', 'system', 'encrypted', 'plain', 'sensitive'])
                        .exactOptional(),
                      updatedAt: z.number().exactOptional(),
                      updatedBy: z.string().nullable().exactOptional(),
                      value: z.string().exactOptional(),
                    }),
                  ),
                ]),
                failed: z.array(
                  z.object({
                    error: z.object({
                      action: z.string().exactOptional(),
                      code: z.string(),
                      envVarId: z.string().exactOptional(),
                      envVarKey: z.string().exactOptional(),
                      gitBranch: z.string().exactOptional(),
                      key: z.string().exactOptional(),
                      link: z.string().exactOptional(),
                      message: z.string(),
                      project: z.string().exactOptional(),
                      target: z
                        .xor([
                          z.array(
                            z.enum([
                              'production',
                              'preview',
                              'development',
                              'preview',
                              'development',
                              'preview',
                              'development',
                            ]),
                          ),
                          z.enum([
                            'production',
                            'preview',
                            'development',
                            'preview',
                            'development',
                            'preview',
                            'development',
                          ]),
                        ])
                        .exactOptional(),
                      value: z
                        .xor([
                          z.string(),
                          z.array(
                            z.enum([
                              'production',
                              'preview',
                              'development',
                              'preview',
                              'development',
                              'preview',
                              'development',
                            ]),
                          ),
                        ])
                        .exactOptional(),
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
    z.object({
      idOrName: z
        .string()
        .meta({
          description: 'The unique project identifier or the project name',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
    }),
  ),
  validator('query', z.object({ teamId: z.string().exactOptional() })),
  validator(
    'json',
    z.xor([
      z.object({
        gitBranch: z
          .string()
          .max(250)
          .nullable()
          .meta({
            description: 'The git branch of the environment variable',
            examples: ['feature-1'],
          })
          .exactOptional(),
        key: z
          .string()
          .meta({ description: 'The name of the environment variable', examples: ['API_URL'] }),
        target: z
          .array(
            z.enum([
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
            ]),
          )
          .meta({
            description: 'The target environment of the environment variable',
            examples: [['production', 'preview']],
          }),
        type: z
          .enum(['system', 'secret', 'encrypted', 'plain', 'sensitive'])
          .meta({ description: 'The type of environment variable', examples: ['plain'] }),
        value: z
          .string()
          .meta({
            description: 'The value of the environment variable',
            examples: ['https://api.vercel.com'],
          }),
      }),
      z.array(
        z.object({
          gitBranch: z
            .string()
            .max(250)
            .nullable()
            .meta({
              description: 'The git branch of the environment variable',
              examples: ['feature-1'],
            })
            .exactOptional(),
          key: z
            .string()
            .meta({ description: 'The name of the environment variable', examples: ['API_URL'] }),
          target: z
            .array(
              z.enum([
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
              ]),
            )
            .meta({
              description: 'The target environment of the environment variable',
              examples: [['production', 'preview']],
            }),
          type: z
            .enum(['system', 'secret', 'encrypted', 'plain', 'sensitive'])
            .meta({ description: 'The type of environment variable', examples: ['plain'] }),
          value: z
            .string()
            .meta({
              description: 'The value of the environment variable',
              examples: ['https://api.vercel.com'],
            }),
        }),
      ),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
