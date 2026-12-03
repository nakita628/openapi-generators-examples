import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SuccessResponseSchema, TagResponseSchema, TagRemoveRequestSchema } from '../components'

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

export const tagHandler = new Hono()
  .get(
    '/tag',
    describeRoute({
      summary: 'Get Tag',
      description: 'Get tag information',
      tags: ['Tag'],
      responses: {
        '200': {
          description: 'Tag information',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagResponseSchema)) },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ tag: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tag/remove',
    describeRoute({
      summary: 'Remove Tag',
      description: 'Remove a tag',
      tags: ['Tag'],
      responses: {
        '200': {
          description: 'Tag removed successfully',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SuccessResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(TagRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
