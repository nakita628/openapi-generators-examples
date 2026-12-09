import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GenerateRequestSchema,
  GenerateResponseSchema,
  GenerateStreamEventSchema,
  ChatRequestSchema,
  ChatResponseSchema,
  ChatStreamEventSchema,
  StatusEventSchema,
  StatusResponseSchema,
  EmbedRequestSchema,
  EmbedResponseSchema,
  CreateRequestSchema,
  CopyRequestSchema,
  DeleteRequestSchema,
  PullRequestSchema,
  PushRequestSchema,
  ShowRequestSchema,
  ShowResponseSchema,
  ListResponseSchema,
  PsResponseSchema,
  VersionResponseSchema,
  UsageResponseSchema,
  BalanceResponseSchema,
  ErrorResponseSchema,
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

export const apiHandler = new Hono()
  .post(
    '/api/generate',
    describeRoute({
      summary: 'Generate a response',
      description: 'Generates a response for the provided prompt',
      operationId: 'generate',
      responses: {
        '200': {
          description: 'Generation responses',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GenerateResponseSchema)),
              example: {
                model: 'gemma4',
                created_at: '2025-10-17T23:14:07.414671Z',
                response: 'Hello! How can I help you today?',
                done: true,
                done_reason: 'stop',
                total_duration: 174560334,
                load_duration: 101397084,
                prompt_eval_count: 11,
                prompt_eval_duration: 13074791,
                eval_count: 18,
                eval_duration: 52479709,
              },
            },
            'application/x-ndjson': {
              schema: resolver(toStandardSchemaV1(GenerateStreamEventSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(GenerateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/chat',
    describeRoute({
      summary: 'Generate a chat message',
      description:
        'Generate the next chat message in a conversation between a user and an assistant.',
      operationId: 'chat',
      responses: {
        '200': {
          description: 'Chat response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChatResponseSchema)),
              example: {
                model: 'gemma4',
                created_at: '2025-10-17T23:14:07.414671Z',
                message: { role: 'assistant', content: 'Hello! How can I help you today?' },
                done: true,
                done_reason: 'stop',
                total_duration: 174560334,
                load_duration: 101397084,
                prompt_eval_count: 11,
                prompt_eval_duration: 13074791,
                eval_count: 18,
                eval_duration: 52479709,
              },
            },
            'application/x-ndjson': { schema: resolver(toStandardSchemaV1(ChatStreamEventSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ChatRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/embed',
    describeRoute({
      summary: 'Generate embeddings',
      description: 'Creates vector embeddings representing the input text',
      operationId: 'embed',
      responses: {
        '200': {
          description: 'Vector embeddings for the input text',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EmbedResponseSchema)),
              example: {
                model: 'embeddinggemma',
                embeddings: [
                  [
                    0.010071029, -0.0017594862, 0.05007221, 0.04692972, 0.054916814, 0.008599704,
                    0.105441414, -0.025878139, 0.12958129, 0.031952348,
                  ],
                ],
                total_duration: 14143917,
                load_duration: 1019500,
                prompt_eval_count: 8,
              },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(EmbedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags',
    describeRoute({
      summary: 'List models',
      description: 'Fetch a list of models and their details',
      operationId: 'list',
      responses: {
        '200': {
          description: 'List available models',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseSchema)),
              example: {
                models: [
                  {
                    name: 'gemma4',
                    model: 'gemma4',
                    modified_at: '2025-10-03T23:34:03.409490317-07:00',
                    size: 9608350245,
                    digest: 'c6eb396dbd5992bbe3f5cdb947e8bbc0ee413d7c17e2beaae69f5d569cf982eb',
                    details: {
                      format: 'gguf',
                      family: 'gemma4',
                      families: ['gemma4'],
                      parameter_size: '8.0B',
                      quantization_level: 'Q4_K_M',
                    },
                  },
                ],
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ps',
    describeRoute({
      summary: 'List running models',
      description: 'Retrieve a list of models that are currently running',
      operationId: 'ps',
      responses: {
        '200': {
          description: 'Models currently loaded into memory',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PsResponseSchema)),
              example: {
                models: [
                  {
                    name: 'gemma4',
                    model: 'gemma4',
                    size: 6591830464,
                    digest: 'c6eb396dbd5992bbe3f5cdb947e8bbc0ee413d7c17e2beaae69f5d569cf982eb',
                    details: {
                      parent_model: '',
                      format: 'gguf',
                      family: 'gemma4',
                      families: ['gemma4'],
                      parameter_size: '8.0B',
                      quantization_level: 'Q4_K_M',
                    },
                    expires_at: '2025-10-17T16:47:07.93355-07:00',
                    size_vram: 5333539264,
                    context_length: 4096,
                  },
                ],
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/show',
    describeRoute({
      summary: 'Show model details',
      operationId: 'show',
      responses: {
        '200': {
          description: 'Model information',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ShowResponseSchema)),
              example: {
                parameters: 'temperature 0.7\nnum_ctx 2048',
                license: 'Gemma Terms of Use \n\nLast modified: February 21, 2024...',
                licenses: ['Gemma Terms of Use \n\nLast modified: February 21, 2024...'],
                capabilities: ['completion', 'thinking', 'vision'],
                thinking: { values: [false, true], default: true },
                modified_at: '2025-08-14T15:49:43.634137516-07:00',
                details: {
                  parent_model: '',
                  format: 'gguf',
                  family: 'gemma4',
                  families: ['gemma4'],
                  parameter_size: '8.0B',
                  quantization_level: 'Q4_K_M',
                },
                model_info: {
                  'gemma4.attention.head_count': 8,
                  'gemma4.attention.head_count_kv': 2,
                  'gemma4.attention.key_length': 512,
                  'gemma4.attention.key_length_swa': 256,
                  'gemma4.attention.layer_norm_rms_epsilon': 0.000001,
                  'gemma4.attention.shared_kv_layers': 18,
                  'gemma4.attention.sliding_window': 512,
                  'gemma4.attention.value_length': 512,
                  'gemma4.attention.value_length_swa': 256,
                  'gemma4.audio.attention.head_count': 8,
                  'gemma4.audio.attention.layer_norm_epsilon': 0.000001,
                  'gemma4.audio.block_count': 12,
                  'gemma4.audio.conv_kernel_size': 5,
                  'gemma4.audio.embedding_length': 1024,
                  'gemma4.audio.feed_forward_length': 4096,
                  'gemma4.block_count': 42,
                  'gemma4.context_length': 131072,
                  'gemma4.embedding_length': 2560,
                  'gemma4.embedding_length_per_layer_input': 256,
                  'gemma4.feed_forward_length': 10240,
                  'gemma4.final_logit_softcapping': 30,
                  'gemma4.rope.dimension_count': 512,
                  'gemma4.rope.dimension_count_swa': 256,
                  'gemma4.rope.freq_base': 1000000,
                  'gemma4.rope.freq_base_swa': 10000,
                  'gemma4.vision.attention.head_count': 12,
                  'gemma4.vision.attention.layer_norm_epsilon': 0.000001,
                  'gemma4.vision.block_count': 16,
                  'gemma4.vision.embedding_length': 768,
                  'gemma4.vision.feed_forward_length': 3072,
                  'gemma4.vision.num_channels': 3,
                  'gemma4.vision.patch_size': 16,
                  'gemma4.vision.projector.scale_factor': 3,
                  'general.architecture': 'gemma4',
                  'general.file_type': 15,
                  'general.quantization_version': 2,
                  'tokenizer.ggml.add_bos_token': false,
                  'tokenizer.ggml.add_eos_token': false,
                  'tokenizer.ggml.add_mask_token': false,
                  'tokenizer.ggml.add_padding_token': false,
                  'tokenizer.ggml.add_unknown_token': false,
                  'tokenizer.ggml.bos_token_id': 2,
                  'tokenizer.ggml.eos_token_id': 1,
                  'tokenizer.ggml.eos_token_ids': [1, 106, 50],
                  'tokenizer.ggml.mask_token_id': 4,
                  'tokenizer.ggml.merges': null,
                  'tokenizer.ggml.model': 'llama',
                  'tokenizer.ggml.padding_token_id': 0,
                  'tokenizer.ggml.pre': 'gemma4',
                  'tokenizer.ggml.scores': null,
                  'tokenizer.ggml.token_type': null,
                  'tokenizer.ggml.tokens': null,
                  'tokenizer.ggml.unknown_token_id': 3,
                },
              },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ShowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/create',
    describeRoute({
      summary: 'Create a model',
      operationId: 'create',
      responses: {
        '200': {
          description: 'Stream of create status updates',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatusResponseSchema)),
              example: { status: 'success' },
            },
            'application/x-ndjson': {
              schema: resolver(toStandardSchemaV1(StatusEventSchema)),
              example: { status: 'success' },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blobs/:digest',
    describeRoute({
      summary: 'Push a blob',
      operationId: 'createBlob',
      responses: {
        '200': { description: 'Blob already exists' },
        '201': { description: 'Blob created' },
        '400': {
          description: 'Invalid digest or blob content',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '500': {
          description: 'Failed to write blob',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ digest: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/blobs/:digest',
    describeRoute({
      summary: 'Check if a blob exists',
      operationId: 'headBlob',
      responses: {
        '200': { description: 'Blob exists' },
        '400': {
          description: 'Invalid digest',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '404': {
          description: 'Blob not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '500': {
          description: 'Failed to inspect blob',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ digest: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/copy',
    describeRoute({
      summary: 'Copy a model',
      operationId: 'copy',
      responses: {
        '200': {
          description: 'Model successfully copied',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatusResponseSchema)),
              example: { status: 'success' },
            },
          },
        },
        '400': {
          description: 'Model could not be copied',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '404': {
          description: 'Source model not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CopyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pull',
    describeRoute({
      summary: 'Pull a model',
      operationId: 'pull',
      responses: {
        '200': {
          description: 'Pull status updates.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatusResponseSchema)),
              example: { status: 'success' },
            },
            'application/x-ndjson': {
              schema: resolver(toStandardSchemaV1(StatusEventSchema)),
              example: { status: 'success' },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(PullRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/push',
    describeRoute({
      summary: 'Push a model',
      operationId: 'push',
      responses: {
        '200': {
          description: 'Push status updates.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatusResponseSchema)),
              example: { status: 'success' },
            },
            'application/x-ndjson': {
              schema: resolver(toStandardSchemaV1(StatusEventSchema)),
              example: { status: 'success' },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(PushRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/delete',
    describeRoute({
      summary: 'Delete a model',
      operationId: 'delete',
      responses: { '200': { description: 'Model successfully deleted' } },
    }),
    validator('json', toStandardSchemaV1(DeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/version',
    describeRoute({
      summary: 'Get version',
      description: 'Retrieve the version of the Ollama',
      operationId: 'version',
      responses: {
        '200': {
          description: 'Version information',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VersionResponseSchema)),
              example: { version: '0.12.6' },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/usage',
    describeRoute({
      summary: 'Cloud usage',
      description: 'Usage statistics for cloud inference, web search, and web fetch.',
      operationId: 'usage',
      servers: [{ url: 'https://ollama.com', description: "Ollama's cloud" }],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Usage for the selected range and scope.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UsageResponseSchema)) },
          },
        },
        '400': {
          description: 'Invalid query parameters.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '401': {
          description: 'Invalid credentials.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '403': {
          description: 'Account suspended or team scope requested without team admin access.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '429': {
          description: 'Too many requests.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          headers: {
            'Retry-After': {
              description: 'Seconds to wait before retrying.',
              schema: { type: 'integer', minimum: 1 },
            },
          },
        },
        '503': {
          description: 'Usage reporting is temporarily unavailable.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          range: Type.Optional(
            Type.Union([Type.Literal('24h'), Type.Literal('7d'), Type.Literal('30d')], {
              default: '7d',
            }),
          ),
          scope: Type.Optional(
            Type.Union([Type.Literal('self'), Type.Literal('team')], { default: 'self' }),
          ),
          group_by: Type.Optional(Type.Literal('model')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/balance',
    describeRoute({
      summary: 'Balance',
      description: 'Check your remaining usage credits.',
      operationId: 'balance',
      servers: [{ url: 'https://ollama.com', description: "Ollama's cloud" }],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Current included and purchased balances.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BalanceResponseSchema)) },
          },
        },
        '400': {
          description: 'Invalid query parameters.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '401': {
          description: 'Invalid credentials.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '403': {
          description: 'Account suspended.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '429': {
          description: 'Too many requests.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          headers: {
            'Retry-After': {
              description: 'Seconds to wait before retrying.',
              schema: { type: 'integer', minimum: 1 },
            },
          },
        },
        '503': {
          description: 'Balance reporting is temporarily unavailable.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
