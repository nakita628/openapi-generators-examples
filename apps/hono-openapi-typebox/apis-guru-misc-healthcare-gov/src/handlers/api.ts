import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ArticlesListSchema,
  BlogListSchema,
  GlossaryListSchema,
  QuestionsListSchema,
  StatesListSchema,
  TopicsListSchema,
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

export const apiHandler = new Hono()
  .get(
    '/api/articles:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ArticlesListSchema)) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ mediaTypeExtension: Type.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/blog:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(BlogListSchema)) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ mediaTypeExtension: Type.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/glossary:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(GlossaryListSchema)) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ mediaTypeExtension: Type.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/questions:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(QuestionsListSchema)) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ mediaTypeExtension: Type.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/states:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(StatesListSchema)) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ mediaTypeExtension: Type.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/topics:mediaTypeExtension',
    describeRoute({
      description: 'Returns pages content.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(TopicsListSchema)) } },
          description: 'OK',
        },
        '404': { description: 'Resource not found.' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ mediaTypeExtension: Type.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
