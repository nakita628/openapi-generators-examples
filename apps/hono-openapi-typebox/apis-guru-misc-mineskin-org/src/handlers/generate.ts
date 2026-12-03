import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GenerateOptionsSchema,
  ErrorResponseResponse,
  GeneratedSkinResponse,
  RateLimitResponseResponse,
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

export const generateHandler = new Hono()
  .post(
    '/generate/upload',
    describeRoute({
      responses: {
        '200': GeneratedSkinResponse,
        '400': ErrorResponseResponse,
        '429': RateLimitResponseResponse,
        '500': ErrorResponseResponse,
      },
      security: [{ apiKey: [], bearerAuth: [] }],
      tags: ['generate'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'user-agent': Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Intersect([
          GenerateOptionsSchema,
          Type.Object({ file: Type.Optional(Type.String()) }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/generate/url',
    describeRoute({
      responses: {
        '200': GeneratedSkinResponse,
        '400': ErrorResponseResponse,
        '429': RateLimitResponseResponse,
        '500': ErrorResponseResponse,
      },
      security: [{ apiKey: [], bearerAuth: [] }],
      tags: ['generate'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'user-agent': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([GenerateOptionsSchema, Type.Object({ url: Type.Optional(Type.String()) })]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/generate/user',
    describeRoute({
      responses: {
        '200': GeneratedSkinResponse,
        '400': ErrorResponseResponse,
        '429': RateLimitResponseResponse,
        '500': ErrorResponseResponse,
      },
      security: [{ apiKey: [], bearerAuth: [] }],
      tags: ['generate'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'user-agent': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          GenerateOptionsSchema,
          Type.Object({ uuid: Type.Optional(Type.String({ minLength: 32, maxLength: 36 })) }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
