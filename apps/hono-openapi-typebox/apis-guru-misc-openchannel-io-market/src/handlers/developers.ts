import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DeveloperSchema, DeveloperPagesSchema } from '../components'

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

export const developersHandler = new Hono()
  .get(
    '/developers',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(DeveloperPagesSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of developers',
      tags: ['developers : Find and modify developers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/developers/:developerId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - Developer is not found' },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(DeveloperSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a single developer',
      tags: ['developers : Find and modify developers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ developerId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/developers/:developerId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(DeveloperSchema)) } },
          description: 'OK',
        },
      },
      summary: "Updates the developer record or adds the developer if it doesn't exist",
      tags: ['developers : Find and modify developers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ developerId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          customData: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/developers/:developerId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - Developer is not found' },
        default: { description: 'OK' },
      },
      summary: 'Removes a single developer',
      tags: ['developers : Find and modify developers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ developerId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/developers/:developerId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The developer is not found' },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(DeveloperSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Updates the developer fields',
      tags: ['developers : Find and modify developers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ developerId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          customData: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
