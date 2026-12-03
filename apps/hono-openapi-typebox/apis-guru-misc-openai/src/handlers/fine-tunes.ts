import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateFineTuneRequestSchema,
  FineTuneSchema,
  ListFineTuneEventsResponseSchema,
  ListFineTunesResponseSchema,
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

export const fineTunesHandler = new Hono()
  .get(
    '/fine-tunes',
    describeRoute({
      operationId: 'listFineTunes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFineTunesResponseSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FineTuneSchema)) } },
          description: 'OK',
        },
      },
      summary:
        'Creates a job that fine-tunes a specified model from a given dataset.\n\nResponse includes details of the enqueued job including job status and the name of the fine-tuned models once complete.\n\n[Learn more about Fine-tuning](/docs/guides/fine-tuning)\n',
      tags: ['OpenAI'],
    }),
    validator('json', toStandardSchemaV1(CreateFineTuneRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fine-tunes/:fine_tune_id',
    describeRoute({
      operationId: 'retrieveFineTune',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FineTuneSchema)) } },
          description: 'OK',
        },
      },
      summary:
        'Gets info about the fine-tune job.\n\n[Learn more about Fine-tuning](/docs/guides/fine-tuning)\n',
      tags: ['OpenAI'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ fine_tune_id: Type.String({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] }) }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FineTuneSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Immediately cancel a fine-tune job.\n',
      tags: ['OpenAI'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ fine_tune_id: Type.String({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] }) }),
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
              schema: resolver(toStandardSchemaV1(ListFineTuneEventsResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({ fine_tune_id: Type.String({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          stream: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
