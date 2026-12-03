import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateFineTuneRequestSchema,
  FineTuneSchema,
  ListFineTuneEventsResponseSchema,
  ListFineTunesResponseSchema,
} from '../components'

export const fineTunesHandler = new Hono()
  .get(
    '/fine-tunes',
    describeRoute({
      operationId: 'listFineTunes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListFineTunesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: "List your organization's fine-tuning jobs\n",
      tags: ['OpenAI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fine-tunes',
    describeRoute({
      operationId: 'createFineTune',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FineTuneSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Creates a job that fine-tunes a specified model from a given dataset.\n\nResponse includes details of the enqueued job including job status and the name of the fine-tuned models once complete.\n\n[Learn more about Fine-tuning](/docs/guides/fine-tuning)\n',
      tags: ['OpenAI'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateFineTuneRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fine-tunes/:fine_tune_id',
    describeRoute({
      operationId: 'retrieveFineTune',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FineTuneSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets info about the fine-tune job.\n\n[Learn more about Fine-tuning](/docs/guides/fine-tuning)\n',
      tags: ['OpenAI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fine_tune_id: Schema.String.annotate({
            jsonSchemaExamples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fine-tunes/:fine_tune_id/cancel',
    describeRoute({
      operationId: 'cancelFineTune',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FineTuneSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Immediately cancel a fine-tune job.\n',
      tags: ['OpenAI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fine_tune_id: Schema.String.annotate({
            jsonSchemaExamples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fine-tunes/:fine_tune_id/events',
    describeRoute({
      operationId: 'listFineTuneEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListFineTuneEventsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get fine-grained status updates for a fine-tune job.\n',
      tags: ['OpenAI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fine_tune_id: Schema.String.annotate({
            jsonSchemaExamples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stream: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
