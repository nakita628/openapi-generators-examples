import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WebhooksAddRequestSchema,
  WebhooksDeleteRequestSchema,
  WebhooksInfoRequestSchema,
  WebhooksListRequestSchema,
  WebhooksListResponseSchema,
  WebhooksUpdateRequestSchema,
  WebhookSchema,
  UnauthorizedResponse,
  ServerErrorResponse,
  WebhookNotFoundResponse,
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

export const webhooksHandler = new Hono()
  .post(
    '/webhooks/list',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Get the list of all webhooks',
      description: 'Get the list of all webhooks defined for this account',
      operationId: 'webhooks/list',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WebhooksListResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(WebhooksListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/add',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Add a new webhook',
      description: 'Create a new webhook to receive event notifications',
      operationId: 'webhooks/add',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(WebhooksAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/info',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Get webhook information',
      description: 'Get the data about an existing webhook',
      operationId: 'webhooks/info',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
        },
        '401': UnauthorizedResponse,
        '404': WebhookNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(WebhooksInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/update',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Update an existing webhook',
      description: 'Update the configuration of an existing webhook',
      operationId: 'webhooks/update',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
        },
        '401': UnauthorizedResponse,
        '404': WebhookNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(WebhooksUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/delete',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Delete an existing webhook',
      description: 'Remove a webhook from the account',
      operationId: 'webhooks/delete',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
        },
        '401': UnauthorizedResponse,
        '404': WebhookNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(WebhooksDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
