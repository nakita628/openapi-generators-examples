import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CreativeCommonsSchema } from '../components'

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

export const creativecommonsHandler = new Hono().get(
  '/creativecommons',
  describeRoute({
    summary: 'Get all Creative Commons licenses',
    description: 'This method returns all available Creative Commons licenses.',
    operationId: 'get_cc_licenses',
    tags: ['Videos\\Creative Commons'],
    responses: {
      '200': {
        description: 'The Creative Commons licenses were returned.',
        content: {
          'application/vnd.vimeo.creativecommons+json': {
            schema: resolver(toStandardSchemaV1(Type.Array(CreativeCommonsSchema))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
