import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AiMultipleAgentResponseSchema,
  AiSingleAgentResponseFullSchema,
  ClientErrorSchema,
  CreateAiAgentSchema,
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

export const aiAgentsHandler = new Hono()
  .get(
    '/ai_agents',
    describeRoute({
      operationId: 'get_ai_agents',
      summary: 'List AI agents',
      description: 'Lists AI agents based on the provided parameters.',
      responses: {
        '200': {
          description: 'A successful response including the agents list.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AiMultipleAgentResponseSchema)),
            },
          },
        },
        '400': {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'An unexpected server error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['AI Studio'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          mode: Type.Optional(Type.Array(Type.String())),
          fields: Type.Optional(Type.Array(Type.String())),
          agent_state: Type.Optional(Type.Array(Type.String())),
          include_box_default: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          marker: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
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
  .post(
    '/ai_agents',
    describeRoute({
      operationId: 'post_ai_agents',
      summary: 'Create AI agent',
      description:
        'Creates an AI agent. At least one of the following capabilities must be provided: `ask`, `text_gen`, `extract`.',
      responses: {
        '200': {
          description: 'Definition of created AI agent.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AiSingleAgentResponseFullSchema)),
            },
          },
        },
        '400': {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'An unexpected server error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['AI Studio'],
    }),
    validator('json', toStandardSchemaV1(CreateAiAgentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai_agents/:agent_id',
    describeRoute({
      operationId: 'get_ai_agents_id',
      summary: 'Get AI agent by agent ID',
      description: 'Gets an AI Agent using the `agent_id` parameter.',
      responses: {
        '200': {
          description: 'A successful response including the agent.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AiSingleAgentResponseFullSchema)),
            },
          },
        },
        '400': {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'An unexpected server error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['AI Studio'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ agent_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai_agents/:agent_id',
    describeRoute({
      operationId: 'put_ai_agents_id',
      summary: 'Update AI agent',
      description: 'Updates an AI agent.',
      responses: {
        '200': {
          description: 'Definition of created AI agent.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AiSingleAgentResponseFullSchema)),
            },
          },
        },
        '400': {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'An unexpected server error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['AI Studio'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ agent_id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateAiAgentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai_agents/:agent_id',
    describeRoute({
      operationId: 'delete_ai_agents_id',
      summary: 'Delete AI agent',
      description: 'Deletes an AI agent using the provided parameters.',
      responses: {
        '204': { description: 'A successful response with no content.' },
        '400': {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returned if the AI agent is not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'An unexpected server error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['AI Studio'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ agent_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
