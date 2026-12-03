import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FeedbackSchema, SeldonMessageSchema } from '../components'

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

export const seldonHandler = new Hono()
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/feedback',
    describeRoute({
      operationId: 'SendFeedback',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SeldonMessageSchema)) },
          },
          description: 'A successful response.',
        },
      },
      security: [{ HTTPBearer: [] }],
      tags: ['External Ambassador API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }),
          deployment: Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FeedbackSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/predictions',
    describeRoute({
      operationId: 'Predict',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SeldonMessageSchema)) },
          },
          description: 'A successful response.',
        },
      },
      security: [{ HTTPBearer: [] }],
      tags: ['External Ambassador API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }),
          deployment: Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SeldonMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
