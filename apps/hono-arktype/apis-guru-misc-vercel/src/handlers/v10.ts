import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v10Handler = new Hono().post(
  '/v10/projects/:idOrName/env',
  sValidator(
    'param',
    type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
    }),
  ),
  sValidator('query', type({ 'teamId?': 'string' })),
  sValidator(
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
