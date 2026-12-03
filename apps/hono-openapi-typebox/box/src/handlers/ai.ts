import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AiAskSchema,
  AiExtractSchema,
  AiExtractStructuredSchema,
  AiExtractStructuredResponseSchema,
  AiResponseSchema,
  AiResponseFullSchema,
  AiTextGenSchema,
  ClientErrorSchema,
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

export const aiHandler = new Hono()
  .post(
    '/ai/ask',
    describeRoute({
      operationId: 'post_ai_ask',
      summary: 'Ask question',
      description:
        "Sends an AI request to supported LLMs and returns an answer specifically focused on the user's question given the provided context.\n\nYou can ask a question about a single file, several files, or the entire contents of a Box Hub. To search across and ask questions about everything in a Box Hub, send a single item with `type` set to `hubs` and the Hub's ID as the `id`. Box AI answers the question using the indexed content of all files in that Hub.\n\nAsking questions about a Box Hub requires Box AI for Hubs to be enabled in the Admin Console before the Hub is created, so that its content is indexed.",
      responses: {
        '200': {
          description: 'A successful response including the answer from the LLM.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AiResponseFullSchema)) },
          },
        },
        '204': {
          description:
            'No content is available to answer the question. This is returned when the request item is a hub, but content in the hubs is not indexed. To ensure content in the hub is indexed, make sure Box AI for Hubs in the Admin Console was enabled before hub creation.',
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
    validator('json', toStandardSchemaV1(AiAskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/text_gen',
    describeRoute({
      operationId: 'post_ai_text_gen',
      summary: 'Generate text',
      description:
        'Sends an AI request to supported Large Language Models (LLMs) and returns generated text based on the provided prompt.',
      responses: {
        '200': {
          description: 'A successful response including the answer from the LLM.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AiResponseSchema)) },
          },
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
    validator('json', toStandardSchemaV1(AiTextGenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/extract',
    describeRoute({
      operationId: 'post_ai_extract',
      summary: 'Extract metadata (freeform)',
      description:
        'Sends an AI request to supported Large Language Models (LLMs) and extracts metadata in form of key-value pairs.\nIn this request, both the prompt and the output can be freeform.\nMetadata template setup before sending the request is not required.',
      responses: {
        '200': {
          description: 'A response including the answer from the LLM.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AiResponseSchema)) },
          },
        },
        '422': {
          description: 'The extraction request could not be processed.',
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
        default: {
          description: 'An unexpected error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['AI'],
    }),
    validator('json', toStandardSchemaV1(AiExtractSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/extract_structured',
    describeRoute({
      operationId: 'post_ai_extract_structured',
      summary: 'Extract metadata (structured)',
      description:
        'Sends an AI request to supported Large Language Models (LLMs) and returns extracted metadata as a set of key-value pairs.\n\nTo define the extraction structure, provide either a metadata template or a list of fields. To learn more about creating templates, see [Creating metadata templates in the Admin Console](https://support.box.com/hc/en-us/articles/360044194033-Customizing-Metadata-Templates)\nor use the [metadata template API](https://developer.box.com/guides/metadata/templates/create).\n\nThis endpoint also supports [Enhanced Extract Agent](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured#enhanced-extract-agent).\n\nFor information about supported file formats and languages, see the [Extract metadata from file (structured)](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured) API guide.',
      responses: {
        '200': {
          description: 'A successful response including the answer from the LLM.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AiExtractStructuredResponseSchema)),
            },
          },
        },
        '422': {
          description: 'The extraction request could not be processed.',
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
        default: {
          description: 'An unexpected error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['AI'],
    }),
    validator('json', toStandardSchemaV1(AiExtractStructuredSchema)),
    (c) => { throw new Error('Not implemented') },
  )
