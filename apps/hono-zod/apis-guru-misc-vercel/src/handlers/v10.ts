import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v10Handler = new Hono().post(
  '/v10/projects/:idOrName/env',
  sValidator(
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
  sValidator('query', z.object({ teamId: z.string().exactOptional() })),
  sValidator(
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
