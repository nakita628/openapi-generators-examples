import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HyperparameterModelSchema } from '../components'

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

export const hyperparameterHandler = new Hono()
  .get(
    '/hyperparameter',
    describeRoute({
      description: 'Get entity global hyperparameters.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HyperparameterModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(HyperparameterModelSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(HyperparameterModelSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get hyperparameters',
      tags: ['Hyperparameter Management'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hyperparameter',
    describeRoute({
      description:
        'Set entity global hyperparameters. Hyperparameters can be overwritten by user and planning level (add to JSON body).',
      responses: { '200': { description: 'Success' } },
      summary: 'Set hyperparameters',
      tags: ['Hyperparameter Management'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(HyperparameterModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
