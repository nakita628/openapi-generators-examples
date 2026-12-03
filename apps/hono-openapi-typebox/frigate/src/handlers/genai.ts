import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GenAIProbeBodySchema, HTTPValidationErrorSchema } from '../components'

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

export const genaiHandler = new Hono()
  .get(
    '/genai/models',
    describeRoute({
      tags: ['App'],
      summary: 'List available GenAI models',
      description:
        '**Access:** Admin role required.\n\nReturns available models for each configured GenAI provider.',
      operationId: 'genai_models_genai_models_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genai/roles',
    describeRoute({
      tags: ['App'],
      summary: 'Get the model assigned to each GenAI role',
      description:
        '**Access:** Admin role required.\n\nReturns the selected model and its context size for each configured GenAI role. Reads only what the client saved when it initialized, so the provider is not queried for its model list.',
      operationId: 'genai_roles_genai_roles_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/genai/probe',
    describeRoute({
      tags: ['App'],
      summary: 'Probe a GenAI provider without saving config',
      description:
        '**Access:** Admin role required.\n\nBuilds a transient client from the request body and returns its available models. Used to validate provider credentials in the UI before saving the configuration.',
      operationId: 'genai_probe_genai_probe_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('json', toStandardSchemaV1(GenAIProbeBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
