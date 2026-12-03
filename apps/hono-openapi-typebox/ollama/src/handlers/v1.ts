import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SystemOneRequestSchema, SystemOneResponseSchema, ErrorResponseSchema } from '../components'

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

export const v1Handler = new Hono().post(
  '/v1/systemone',
  describeRoute({
    summary: 'Answer typed questions',
    description:
      "Answer choice, yes/no, and scoring questions with a System One model, locally or in Ollama's cloud. Requires Ollama v0.35.0 or later, or v0.40.5 or later for cloud models. See the [decision guide](/capabilities/decision) for examples.\n",
    operationId: 'systemone',
    servers: [
      { url: 'http://localhost:11434', description: 'Ollama' },
      { url: 'https://ollama.com', description: "Ollama's cloud" },
    ],
    security: [{}, { bearerAuth: [] }],
    responses: {
      '200': {
        description:
          'Answers and token usage for all questions. Example probabilities and confidence are rounded to four decimal places; results and usage can vary with the model and server configuration.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SystemOneResponseSchema)),
            example: {
              model: 'nimble',
              answers: {
                label: {
                  type: 'choice',
                  choice: 'bug',
                  probabilities: { billing: 0.0125, bug: 0.9781, account: 0.0093 },
                  confidence: 0.8906,
                },
              },
              usage: { input_tokens: 174, output_tokens: 1 },
            },
          },
        },
      },
      '400': {
        description:
          "Invalid request, unsupported model or runner, or a rendered prompt that exceeds the loaded context or a cloud model's token limit.",
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
      '401': {
        description:
          'A cloud model was requested without signing in, or with an invalid API key. Through a local server, the response includes a `signin_url`.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
      '402': {
        description:
          "The cloud model isn't included in the Free plan. Add usage credits or upgrade. Also returned when a payment fails.",
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
      '404': {
        description: 'Model not found. Download a local model before making a request.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
      '413': {
        description:
          "Local text and schema exceed 64 KiB or the request exceeds 32 MiB, or a cloud request exceeds 13 MiB or the model's context window.",
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            example: { error: 'text and schema must not exceed 64 KiB' },
          },
        },
      },
      '500': {
        description: 'Model loading, rendering, or scoring failed.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(SystemOneRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
