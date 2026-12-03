import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AiAgentSchema, ClientErrorSchema } from '../components'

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

export const aiAgentDefaultHandler = new Hono().get(
  '/ai_agent_default',
  describeRoute({
    operationId: 'get_ai_agent_default',
    summary: 'Get AI agent default configuration',
    description: 'Get the AI agent default config.',
    responses: {
      '200': {
        description:
          'A successful response including the default agent configuration.\nThis response can be one of the following four objects:\n* AI agent for questions\n* AI agent for text generation\n* AI agent for freeform metadata extraction\n* AI agent for structured metadata extraction.\nThe response depends on the agent configuration requested in this endpoint.',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(AiAgentSchema)) } },
      },
      '500': {
        description: 'An unexpected server error.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected error.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['AI'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        mode: Type.Union([
          Type.Literal('ask'),
          Type.Literal('text_gen'),
          Type.Literal('extract'),
          Type.Literal('extract_structured'),
        ]),
        language: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
