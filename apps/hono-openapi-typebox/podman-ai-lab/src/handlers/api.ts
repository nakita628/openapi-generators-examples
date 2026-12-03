import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ListResponseSchema,
  ProcessResponseSchema,
  PullRequestSchema,
  ProgressResponseSchema,
  ShowRequestSchema,
  ShowResponseSchema,
  GenerateRequestSchema,
  GenerateResponseSchema,
  ChatRequestSchema,
  ChatResponseSchema,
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
  .get(
    '/api/version',
    describeRoute({
      operationId: 'getServerVersion',
      tags: ['server'],
      description: 'Return the Podman Desktop AI Lab API server version',
      summary: 'Return the Podman Desktop AI Lab API server version',
      responses: {
        '200': {
          description: 'The Podman Desktop AI Lab API server version was successfully fetched',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ version: Type.String() }, { additionalProperties: false }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags',
    describeRoute({
      operationId: 'getModels',
      tags: ['models'],
      description: 'List models that are available locally',
      summary: 'List models that are available locally',
      responses: {
        '200': {
          description: 'The models were successfully fetched',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListResponseSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pull',
    describeRoute({
      operationId: 'pullModel',
      tags: ['models'],
      description: 'Download a model from the Podman AI Lab catalog.\n',
      summary: 'Download a model from the Podman AI Lab Catalog.\n',
      responses: {
        '200': {
          description: 'Model was successfully pulled',
          content: {
            'application/x-ndjson': {
              schema: resolver(toStandardSchemaV1(ProgressResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(PullRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/show',
    describeRoute({
      operationId: 'showModel',
      tags: ['models'],
      description:
        'Not implemented, returns an empty object - Show information about a model including details, modelfile, template, \nparameters, license, and system prompt.\n',
      summary:
        'Show information about a model including details, modelfile, template, \nparameters, license, and system prompt.\n',
      responses: {
        '200': {
          description: "The model's information was successfully fetched",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ShowResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ShowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/generate',
    describeRoute({
      operationId: 'generateResponse',
      tags: ['generate'],
      description:
        'Generate a response for a given prompt with a provided model. This is \na streaming endpoint, so there will be a series of responses. The \nfinal response object will include statistics and additional data from \nthe request.\n',
      summary:
        'Generate a response for a given prompt with a provided model. This is \na streaming endpoint, so there will be a series of responses. The final \nresponse object will include statistics and additional data from the \nrequest.\n',
      responses: {
        '200': {
          description: 'A response was successfully generated for the prompt',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenerateResponseSchema)) },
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
      operationId: 'generateChat',
      tags: ['chat', 'generate'],
      description:
        'Generate the next message in a chat with a provided model. This is a \nstreaming endpoint, so there will be a series of responses. Streaming \ncan be disabled using "stream": false. The final response object will \ninclude statistics and additional data from the request.\n',
      summary:
        'Generate the next message in a chat with a provided model. This is a \nstreaming endpoint, so there will be a series of responses. Streaming \ncan be disabled using "stream": false. The final response object will \ninclude statistics and additional data from the request.\n',
      responses: {
        '200': {
          description: 'The next message was successfully generated for the chat',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ChatResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ChatRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ps',
    describeRoute({
      operationId: 'getRunningModels',
      tags: ['models'],
      description: 'List running models',
      summary: 'List running models',
      responses: {
        '200': {
          description: 'The list of running models was successfully fetched',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProcessResponseSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
