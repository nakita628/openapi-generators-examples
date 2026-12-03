import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TelephonyCredentialCreateRequestSchema,
  TelephonyCredentialUpdateRequestSchema,
  GetAllTelephonyCredentialResponseResponse,
  ListTagsResponseResponse,
  TelephonyCredentialResponseResponse,
} from '../components'

export const telephonyCredentialsHandler = new Hono()
  .get(
    '/telephony_credentials',
    describeRoute({
      description: 'List all On-demand Credentials.',
      operationId: 'findTelephonyCredentials',
      responses: {
        '200': GetAllTelephonyCredentialResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List all credentials',
      tags: ['Credentials'],
    }),
    validator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        'filter[tag]': v.optional(v.string()),
        'filter[name]': v.optional(v.string()),
        'filter[status]': v.optional(v.string()),
        'filter[resource_id]': v.optional(v.string()),
        'filter[sip_username]': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telephony_credentials',
    describeRoute({
      description: 'Create a credential.',
      operationId: 'CreateTelephonyCredential',
      responses: {
        '201': TelephonyCredentialResponseResponse,
        '422': { description: 'Bad request' },
      },
      summary: 'Create a credential',
      tags: ['Credentials'],
    }),
    validator('json', TelephonyCredentialCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telephony_credentials/tags',
    describeRoute({
      description: 'Returns a list of tags used on Credentials',
      operationId: 'listTags',
      responses: {
        '200': ListTagsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List all tags',
      tags: ['Credentials'],
    }),
    validator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telephony_credentials/:id',
    describeRoute({
      description: 'Get the details of an existing On-demand Credential.',
      operationId: 'getTelephonyCredential',
      responses: {
        '200': TelephonyCredentialResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'Get a credential',
      tags: ['Credentials'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/telephony_credentials/:id',
    describeRoute({
      description: 'Delete an existing credential.',
      operationId: 'DeleteTelephonyCredential',
      responses: {
        '200': TelephonyCredentialResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Delete a credential',
      tags: ['Credentials'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/telephony_credentials/:id',
    describeRoute({
      description: 'Update an existing credential.',
      operationId: 'UpdateTelephonyCredential',
      responses: {
        '200': TelephonyCredentialResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Update a credential',
      tags: ['Credentials'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', TelephonyCredentialUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telephony_credentials/:id/actions/:action',
    describeRoute({
      description:
        'Perform activate or deactivate action on provided Credential. Activate action will change the status to active, making it possible to connect calls with the credential. Deactivate action will change the status to inactive, making it impossible to connect calls with the credential.',
      operationId: 'telephonyCredentialAction',
      responses: {
        '200': TelephonyCredentialResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'Perform activate or deactivate action on provided Credential',
      tags: ['Credentials'],
    }),
    validator(
      'param',
      v.object({ id: v.string(), action: v.picklist(['activate', 'deactivate']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telephony_credentials/:id/token',
    describeRoute({
      description: 'Create an Access Token (JWT) for the credential.',
      operationId: 'CreateTelephonyCredentialToken',
      responses: {
        '201': {
          content: {
            'text/plain': {
              schema: resolver(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'JWT',
        },
        '404': { description: 'Resource not Found' },
      },
      summary: 'Create an Access Token.',
      tags: ['Access Tokens'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
