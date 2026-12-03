import { t, type UnwrapSchema } from 'elysia'

export const V10Model = {
  createProjectEnvParams: t.Object({
    idOrName: t.String({
      examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
      description: 'The unique project identifier or the project name',
    }),
  }),
  createProjectEnvQuery: t.Object({ teamId: t.Optional(t.String()) }),
  createProjectEnvBody: t.Union([
    t.Object({
      gitBranch: t.Optional(
        t.Union([
          t.String({
            maxLength: 250,
            examples: ['feature-1'],
            description: 'The git branch of the environment variable',
          }),
          t.Null(),
        ]),
      ),
      key: t.String({ examples: ['API_URL'], description: 'The name of the environment variable' }),
      target: t.Array(
        t.UnionEnum(
          [
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
          ],
          { default: undefined },
        ),
        {
          examples: [['production', 'preview']],
          description: 'The target environment of the environment variable',
        },
      ),
      type: t.UnionEnum(['system', 'secret', 'encrypted', 'plain', 'sensitive'], {
        examples: ['plain'],
        description: 'The type of environment variable',
        default: undefined,
      }),
      value: t.String({
        examples: ['https://api.vercel.com'],
        description: 'The value of the environment variable',
      }),
    }),
    t.Array(
      t.Object({
        gitBranch: t.Optional(
          t.Union([
            t.String({
              maxLength: 250,
              examples: ['feature-1'],
              description: 'The git branch of the environment variable',
            }),
            t.Null(),
          ]),
        ),
        key: t.String({
          examples: ['API_URL'],
          description: 'The name of the environment variable',
        }),
        target: t.Array(
          t.UnionEnum(
            [
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
            ],
            { default: undefined },
          ),
          {
            examples: [['production', 'preview']],
            description: 'The target environment of the environment variable',
          },
        ),
        type: t.UnionEnum(['system', 'secret', 'encrypted', 'plain', 'sensitive'], {
          examples: ['plain'],
          description: 'The type of environment variable',
          default: undefined,
        }),
        value: t.String({
          examples: ['https://api.vercel.com'],
          description: 'The value of the environment variable',
        }),
      }),
    ),
  ]),
  createProjectEnvResponse200: t.Union([
    t.Array(
      t.Object({
        configurationId: t.Optional(t.Union([t.String(), t.Null()])),
        createdAt: t.Optional(t.Number()),
        createdBy: t.Optional(t.Union([t.String(), t.Null()])),
        decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
        edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
        edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
        gitBranch: t.Optional(t.String()),
        id: t.Optional(t.String()),
        key: t.String(),
        target: t.Optional(
          t.Union([
            t.Array(
              t.UnionEnum(
                [
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ],
                { default: undefined },
              ),
            ),
            t.UnionEnum(
              [
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ],
              { default: undefined },
            ),
          ]),
        ),
        type: t.UnionEnum(['secret', 'system', 'encrypted', 'plain', 'sensitive'], {
          default: undefined,
        }),
        updatedAt: t.Optional(t.Number()),
        updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
        value: t.String(),
      }),
    ),
    t.Object({
      configurationId: t.Optional(t.Union([t.String(), t.Null()])),
      createdAt: t.Optional(t.Number()),
      createdBy: t.Optional(t.Union([t.String(), t.Null()])),
      decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
      edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
      edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
      gitBranch: t.Optional(t.String()),
      id: t.Optional(t.String()),
      key: t.Optional(t.String()),
      system: t.Optional(t.Boolean()),
      target: t.Optional(
        t.Union([
          t.Array(
            t.UnionEnum(
              [
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ],
              { default: undefined },
            ),
          ),
          t.UnionEnum(
            [
              'production',
              'preview',
              'development',
              'preview',
              'development',
              'preview',
              'development',
            ],
            { default: undefined },
          ),
        ]),
      ),
      type: t.Optional(
        t.UnionEnum(['secret', 'system', 'encrypted', 'plain', 'sensitive'], {
          default: undefined,
        }),
      ),
      updatedAt: t.Optional(t.Number()),
      updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
      value: t.Optional(t.String()),
    }),
  ]),
  createProjectEnvResponse201: t.Object({
    created: t.Union([
      t.Object({
        configurationId: t.Optional(t.Union([t.String(), t.Null()])),
        createdAt: t.Optional(t.Number()),
        createdBy: t.Optional(t.Union([t.String(), t.Null()])),
        decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
        edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
        edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
        gitBranch: t.Optional(t.String()),
        id: t.Optional(t.String()),
        key: t.Optional(t.String()),
        system: t.Optional(t.Boolean()),
        target: t.Optional(
          t.Union([
            t.Array(
              t.UnionEnum(
                [
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ],
                { default: undefined },
              ),
            ),
            t.UnionEnum(
              [
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ],
              { default: undefined },
            ),
          ]),
        ),
        type: t.Optional(
          t.UnionEnum(['secret', 'system', 'encrypted', 'plain', 'sensitive'], {
            default: undefined,
          }),
        ),
        updatedAt: t.Optional(t.Number()),
        updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
        value: t.Optional(t.String()),
      }),
      t.Array(
        t.Object({
          configurationId: t.Optional(t.Union([t.String(), t.Null()])),
          createdAt: t.Optional(t.Number()),
          createdBy: t.Optional(t.Union([t.String(), t.Null()])),
          decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
          edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
          edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
          gitBranch: t.Optional(t.String()),
          id: t.Optional(t.String()),
          key: t.Optional(t.String()),
          system: t.Optional(t.Boolean()),
          target: t.Optional(
            t.Union([
              t.Array(
                t.UnionEnum(
                  [
                    'production',
                    'preview',
                    'development',
                    'preview',
                    'development',
                    'preview',
                    'development',
                  ],
                  { default: undefined },
                ),
              ),
              t.UnionEnum(
                [
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ],
                { default: undefined },
              ),
            ]),
          ),
          type: t.Optional(
            t.UnionEnum(['secret', 'system', 'encrypted', 'plain', 'sensitive'], {
              default: undefined,
            }),
          ),
          updatedAt: t.Optional(t.Number()),
          updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
          value: t.Optional(t.String()),
        }),
      ),
    ]),
    failed: t.Array(
      t.Object({
        error: t.Object({
          action: t.Optional(t.String()),
          code: t.String(),
          envVarId: t.Optional(t.String()),
          envVarKey: t.Optional(t.String()),
          gitBranch: t.Optional(t.String()),
          key: t.Optional(t.String()),
          link: t.Optional(t.String()),
          message: t.String(),
          project: t.Optional(t.String()),
          target: t.Optional(
            t.Union([
              t.Array(
                t.UnionEnum(
                  [
                    'production',
                    'preview',
                    'development',
                    'preview',
                    'development',
                    'preview',
                    'development',
                  ],
                  { default: undefined },
                ),
              ),
              t.UnionEnum(
                [
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ],
                { default: undefined },
              ),
            ]),
          ),
          value: t.Optional(
            t.Union([
              t.String(),
              t.Array(
                t.UnionEnum(
                  [
                    'production',
                    'preview',
                    'development',
                    'preview',
                    'development',
                    'preview',
                    'development',
                  ],
                  { default: undefined },
                ),
              ),
            ]),
          ),
        }),
      }),
    ),
  }),
} as const

export type V10Model = { [k in keyof typeof V10Model]: UnwrapSchema<(typeof V10Model)[k]> }
