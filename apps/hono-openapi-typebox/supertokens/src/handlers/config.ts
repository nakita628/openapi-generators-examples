import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StatusOKSchema,
  _400Response,
  _401Response,
  _404Response,
  _500Response,
} from '../components'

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

export const configHandler = new Hono().get(
  '/config',
  describeRoute({
    tags: ['Core'],
    operationId: 'getConfig',
    description: 'Get path to the loaded config file\n',
    responses: {
      '200': {
        description: 'get api version',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Union([
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    path: Type.Optional(
                      Type.String({ examples: ['/usr/lib/supertokens/config.yaml'] }),
                    ),
                  }),
                  Type.Object({ status: Type.Optional(Type.Literal('NOT_ALLOWED')) }),
                ]),
              ),
            ),
          },
        },
      },
      '400': _400Response,
      '401': _401Response,
      '404': _404Response,
      '500': _500Response,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ pid: Type.Optional(Type.String({ examples: [21307] })) })),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
