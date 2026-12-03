import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v10Handler = new Hono().post(
  '/v10/projects/:idOrName/env',
  sValidator(
    'param',
    v.object({
      idOrName: v.pipe(
        v.string(),
        v.description('The unique project identifier or the project name'),
        v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
      ),
    }),
  ),
  sValidator('query', v.partial(v.object({ teamId: v.string() }))),
  sValidator(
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
