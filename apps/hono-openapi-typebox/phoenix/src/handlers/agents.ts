import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HTTPValidationErrorSchema, LegacyChatRequestSchema } from '../components'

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

export const agentsHandler = new Hono().post(
  '/agents/server/sessions/:session_id/chat',
  describeRoute({
    tags: ['chat'],
    summary: 'Run Headless Agent',
    operationId: 'legacyServerAgentChat',
    deprecated: true,
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
      '400': {
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Bad Request',
      },
      '401': {
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Unauthorized',
      },
      '403': {
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Forbidden',
      },
      '404': {
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Not Found',
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
        },
      },
      '507': {
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Insufficient Storage',
      },
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
  validator('json', toStandardSchemaV1(LegacyChatRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
