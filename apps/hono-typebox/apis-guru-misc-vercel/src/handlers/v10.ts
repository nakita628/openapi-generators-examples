import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v10Handler = new Hono().post(
  '/v10/projects/:idOrName/env',
  tbValidator(
    'param',
    Type.Object({
      idOrName: Type.String({
        description: 'The unique project identifier or the project name',
        examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
      }),
    }),
  ),
  tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
  tbValidator(
    'json',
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
      ),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
