import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/v1/cloud-plugin',
    describeRoute({
      externalDocs: { url: 'https://reference.wolfram.com/language/' },
      operationId: 'getWolframCloudResults',
      responses: {
        '200': {
          content: { 'text/plain': {} },
          description: 'The result of the Wolfram Language evaluation',
        },
        '400': { description: "The request is missing the 'input' parameter" },
        '403': { description: 'Unauthorized' },
        '500': { description: 'Wolfram Cloud was unable to generate a result' },
        '503': {
          description:
            'Service temporarily unavailable. This may be the result of too many requests.',
        },
      },
      summary: 'Evaluate Wolfram Language code',
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ input: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/llm-api',
    describeRoute({
      externalDocs: { url: 'https://products.wolframalpha.com/api' },
      operationId: 'getWolframAlphaResults',
      responses: {
        '200': {
          content: { 'text/plain': {} },
          description: 'The result of the Wolfram|Alpha query',
        },
        '400': { description: "The request is missing the 'input' parameter" },
        '403': { description: 'Unauthorized' },
        '500': { description: 'Wolfram|Alpha was unable to generate a result' },
        '501': { description: 'Wolfram|Alpha was unable to generate a result' },
        '503': {
          description:
            'Service temporarily unavailable. This may be the result of too many requests.',
        },
      },
      summary: 'Get Wolfram|Alpha results',
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ input: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
