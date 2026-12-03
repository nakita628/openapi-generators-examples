import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[tag]': z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[status]': z.string().exactOptional(),
        'filter[resource_id]': z.string().exactOptional(),
        'filter[sip_username]': z.string().exactOptional(),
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
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string(), action: z.enum(['activate', 'deactivate']) })),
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
                z
                  .string()
                  .meta({
                    examples: [
                      'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
                    ],
                  }),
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
