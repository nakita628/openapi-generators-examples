import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v10Router = t.router({
  postV10ProjectsIdOrNameEnv: t.procedure
    .input(
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        'teamId?': 'string',
        body: type(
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
      }),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
