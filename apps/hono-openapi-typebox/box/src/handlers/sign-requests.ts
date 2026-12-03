import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  SignRequestSchema,
  SignRequestCancelRequestSchema,
  SignRequestCreateRequestSchema,
  SignRequestsSchema,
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

export const signRequestsHandler = new Hono()
  .post(
    '/sign_requests/:sign_request_id/cancel',
    describeRoute({
      operationId: 'post_sign_requests_id_cancel',
      summary: 'Cancel Box Sign request',
      description: 'Cancels a sign request.',
      responses: {
        '200': {
          description: 'Returns a Sign Request object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SignRequestSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when the sign request cannot be found or the user does\nnot have access to the sign request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Sign requests'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sign_request_id: Type.String() }))),
    validator('json', toStandardSchemaV1(SignRequestCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_requests/:sign_request_id/resend',
    describeRoute({
      operationId: 'post_sign_requests_id_resend',
      summary: 'Resend Box Sign request',
      description: 'Resends a signature request email to all outstanding signers.',
      responses: {
        '202': {
          description:
            'Returns an empty response when the API call was successful.\nThe email notifications will be sent asynchronously.',
        },
        '404': {
          description:
            'Returns an error when the signature request cannot be found or the user does\nnot have access to the signature request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Sign requests'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sign_request_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sign_requests/:sign_request_id',
    describeRoute({
      operationId: 'get_sign_requests_id',
      summary: 'Get Box Sign request by ID',
      description: 'Gets a sign request by ID.',
      responses: {
        '200': {
          description: 'Returns a signature request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SignRequestSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when the signature request cannot be found, the user does\nnot have access to the signature request, or `sign_files` and/or\n`parent_folder` is deleted.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Sign requests'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sign_request_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sign_requests',
    describeRoute({
      operationId: 'get_sign_requests',
      summary: 'List Box Sign requests',
      description:
        'Gets signature requests created by a user. If the `sign_files` and/or\n`parent_folder` are deleted, the signature request will not return in the list.',
      responses: {
        '200': {
          description: 'Returns a collection of sign requests.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SignRequestsSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Sign requests'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          marker: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          senders: Type.Optional(Type.Array(Type.String())),
          shared_requests: Type.Optional(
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
  .post(
    '/sign_requests',
    describeRoute({
      operationId: 'post_sign_requests',
      summary: 'Create Box Sign request',
      description:
        'Creates a signature request. This involves preparing a document for signing and\nsending the signature request to signers.',
      responses: {
        '201': {
          description: 'Returns a Box Sign request object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SignRequestSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Sign requests'],
    }),
    validator('json', toStandardSchemaV1(SignRequestCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
