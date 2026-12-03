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
              toStandardSchemaV1(
                Type.Union([
                  Type.Array(
                    Type.Object({
                      configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      createdAt: Type.Optional(Type.Number()),
                      createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      decrypted: Type.Optional(
                        Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                      ),
                      edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      gitBranch: Type.Optional(Type.String()),
                      id: Type.Optional(Type.String()),
                      key: Type.String(),
                      target: Type.Optional(
                        Type.Union([
                          Type.Array(
                            Type.Union([
                              Type.Literal('production'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                            ]),
                          ),
                          Type.Union([
                            Type.Literal('production'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                          ]),
                        ]),
                      ),
                      type: Type.Union([
                        Type.Literal('secret'),
                        Type.Literal('system'),
                        Type.Literal('encrypted'),
                        Type.Literal('plain'),
                        Type.Literal('sensitive'),
                      ]),
                      updatedAt: Type.Optional(Type.Number()),
                      updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      value: Type.String(),
                    }),
                  ),
                  Type.Object({
                    configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    createdAt: Type.Optional(Type.Number()),
                    createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    decrypted: Type.Optional(
                      Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                    ),
                    edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    gitBranch: Type.Optional(Type.String()),
                    id: Type.Optional(Type.String()),
                    key: Type.Optional(Type.String()),
                    system: Type.Optional(Type.Boolean()),
                    target: Type.Optional(
                      Type.Union([
                        Type.Array(
                          Type.Union([
                            Type.Literal('production'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                          ]),
                        ),
                        Type.Union([
                          Type.Literal('production'),
                          Type.Literal('preview'),
                          Type.Literal('development'),
                          Type.Literal('preview'),
                          Type.Literal('development'),
                          Type.Literal('preview'),
                          Type.Literal('development'),
                        ]),
                      ]),
                    ),
                    type: Type.Optional(
                      Type.Union([
                        Type.Literal('secret'),
                        Type.Literal('system'),
                        Type.Literal('encrypted'),
                        Type.Literal('plain'),
                        Type.Literal('sensitive'),
                      ]),
                    ),
                    updatedAt: Type.Optional(Type.Number()),
                    updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    value: Type.Optional(Type.String()),
                  }),
                ]),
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
              toStandardSchemaV1(
                Type.Object({
                  created: Type.Union([
                    Type.Object({
                      configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      createdAt: Type.Optional(Type.Number()),
                      createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      decrypted: Type.Optional(
                        Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                      ),
                      edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      gitBranch: Type.Optional(Type.String()),
                      id: Type.Optional(Type.String()),
                      key: Type.Optional(Type.String()),
                      system: Type.Optional(Type.Boolean()),
                      target: Type.Optional(
                        Type.Union([
                          Type.Array(
                            Type.Union([
                              Type.Literal('production'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                            ]),
                          ),
                          Type.Union([
                            Type.Literal('production'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                          ]),
                        ]),
                      ),
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('secret'),
                          Type.Literal('system'),
                          Type.Literal('encrypted'),
                          Type.Literal('plain'),
                          Type.Literal('sensitive'),
                        ]),
                      ),
                      updatedAt: Type.Optional(Type.Number()),
                      updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      value: Type.Optional(Type.String()),
                    }),
                    Type.Array(
                      Type.Object({
                        configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        createdAt: Type.Optional(Type.Number()),
                        createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        decrypted: Type.Optional(
                          Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                        ),
                        edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        gitBranch: Type.Optional(Type.String()),
                        id: Type.Optional(Type.String()),
                        key: Type.Optional(Type.String()),
                        system: Type.Optional(Type.Boolean()),
                        target: Type.Optional(
                          Type.Union([
                            Type.Array(
                              Type.Union([
                                Type.Literal('production'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                              ]),
                            ),
                            Type.Union([
                              Type.Literal('production'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                            ]),
                          ]),
                        ),
                        type: Type.Optional(
                          Type.Union([
                            Type.Literal('secret'),
                            Type.Literal('system'),
                            Type.Literal('encrypted'),
                            Type.Literal('plain'),
                            Type.Literal('sensitive'),
                          ]),
                        ),
                        updatedAt: Type.Optional(Type.Number()),
                        updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        value: Type.Optional(Type.String()),
                      }),
                    ),
                  ]),
                  failed: Type.Array(
                    Type.Object({
                      error: Type.Object({
                        action: Type.Optional(Type.String()),
                        code: Type.String(),
                        envVarId: Type.Optional(Type.String()),
                        envVarKey: Type.Optional(Type.String()),
                        gitBranch: Type.Optional(Type.String()),
                        key: Type.Optional(Type.String()),
                        link: Type.Optional(Type.String()),
                        message: Type.String(),
                        project: Type.Optional(Type.String()),
                        target: Type.Optional(
                          Type.Union([
                            Type.Array(
                              Type.Union([
                                Type.Literal('production'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                              ]),
                            ),
                            Type.Union([
                              Type.Literal('production'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                            ]),
                          ]),
                        ),
                        value: Type.Optional(
                          Type.Union([
                            Type.String(),
                            Type.Array(
                              Type.Union([
                                Type.Literal('production'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                              ]),
                            ),
                          ]),
                        ),
                      }),
                    }),
                  ),
                }),
              ),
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
    toStandardSchemaV1(
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
      }),
    ),
  ),
  validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Union([
        Type.Object({
          gitBranch: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 250,
                description: 'The git branch of the environment variable',
                examples: ['feature-1'],
              }),
              Type.Null(),
            ]),
          ),
          key: Type.String({
            description: 'The name of the environment variable',
            examples: ['API_URL'],
          }),
          target: Type.Array(
            Type.Union([
              Type.Literal(
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
              ),
              Type.Literal('mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe'),
              Type.Literal(
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
              ),
            ]),
            {
              description: 'The target environment of the environment variable',
              examples: [['production', 'preview']],
            },
          ),
          type: Type.Union(
            [
              Type.Literal('system'),
              Type.Literal('secret'),
              Type.Literal('encrypted'),
              Type.Literal('plain'),
              Type.Literal('sensitive'),
            ],
            { description: 'The type of environment variable', examples: ['plain'] },
          ),
          value: Type.String({
            description: 'The value of the environment variable',
            examples: ['https://api.vercel.com'],
          }),
        }),
        Type.Array(
          Type.Object({
            gitBranch: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 250,
                  description: 'The git branch of the environment variable',
                  examples: ['feature-1'],
                }),
                Type.Null(),
              ]),
            ),
            key: Type.String({
              description: 'The name of the environment variable',
              examples: ['API_URL'],
            }),
            target: Type.Array(
              Type.Union([
                Type.Literal(
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                ),
              ]),
              {
                description: 'The target environment of the environment variable',
                examples: [['production', 'preview']],
              },
            ),
            type: Type.Union(
              [
                Type.Literal('system'),
                Type.Literal('secret'),
                Type.Literal('encrypted'),
                Type.Literal('plain'),
                Type.Literal('sensitive'),
              ],
              { description: 'The type of environment variable', examples: ['plain'] },
            ),
            value: Type.String({
              description: 'The value of the environment variable',
              examples: ['https://api.vercel.com'],
            }),
          }),
        ),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
