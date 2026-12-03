import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AiMultipleAgentResponseSchema,
  AiSingleAgentResponseFullSchema,
  ClientErrorSchema,
  CreateAiAgentSchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(AiMultipleAgentResponseSchema)),
            },
          },
        },
        '400': {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'An unexpected server error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['AI Studio'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          agent_state: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          include_box_default: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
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
              schema: resolver(Schema.toStandardSchemaV1(AiSingleAgentResponseFullSchema)),
            },
          },
        },
        '400': {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'An unexpected server error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['AI Studio'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateAiAgentSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(AiSingleAgentResponseFullSchema)),
            },
          },
        },
        '400': {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'An unexpected server error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['AI Studio'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(AiSingleAgentResponseFullSchema)),
            },
          },
        },
        '400': {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'An unexpected server error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['AI Studio'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateAiAgentSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returned if the AI agent is not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '500': {
          description: 'An unexpected server error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['AI Studio'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
