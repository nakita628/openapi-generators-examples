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

export const sksTemplateHandler = new Hono().get(
  '/sks-template/:kube-version/:variant',
  describeRoute({
    tags: ['nodepool-template'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ 'active-template': Type.Optional(Type.String({ format: 'uuid' })) }),
              ),
            ),
          },
        },
      },
    },
    description: 'Get the active template for a given kube version and variant (standard | nvidia)',
    summary: '',
    operationId: 'get-active-nodepool-template',
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        'kube-version': Type.String(),
        variant: Type.Union([Type.Literal('standard'), Type.Literal('nvidia')]),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
