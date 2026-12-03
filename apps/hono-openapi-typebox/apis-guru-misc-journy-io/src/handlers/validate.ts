import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const validateHandler = new Hono().get(
  '/validate',
  describeRoute({
    description:
      'Endpoint used to test the validity and some basic information about a specific API Key.',
    operationId: 'getValidity',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object(
                    { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                    {
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    },
                  ),
                  Type.Object({
                    data: Type.Object(
                      { permissions: Type.Array(Type.String()) },
                      { description: 'Validation of API Key' },
                    ),
                  }),
                ]),
              ),
            ),
          },
        },
        description: 'Key validation',
        headers: {
          'X-RateLimit-Limit': {
            description: 'Request limit per minute.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of requests left for the time window.',
            schema: { type: 'integer' },
          },
        },
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object(
                    { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                    {
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    },
                  ),
                  Type.Object(
                    { message: Type.String() },
                    { description: 'The message specifies what is done' },
                  ),
                ]),
              ),
            ),
          },
        },
        description: 'No API Key was provided or the key is not authorised to perform the action',
        headers: {
          'X-RateLimit-Limit': {
            description: 'Request limit per minute.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of requests left for the time window.',
            schema: { type: 'integer' },
          },
        },
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object(
                    { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                    {
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    },
                  ),
                  Type.Object(
                    { message: Type.String() },
                    { description: 'The message specifies what is done' },
                  ),
                ]),
              ),
            ),
          },
        },
        description: 'The API Key provided is currently not enabled',
        headers: {
          'X-RateLimit-Limit': {
            description: 'Request limit per minute.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of requests left for the time window.',
            schema: { type: 'integer' },
          },
        },
      },
      '429': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object(
                    { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                    {
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    },
                  ),
                  Type.Object(
                    { message: Type.String() },
                    { description: 'The message specifies what is done' },
                  ),
                ]),
              ),
            ),
          },
        },
        description: 'Too many API requests were send',
        headers: {
          'X-RateLimit-Limit': {
            description: 'Request limit per minute.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of requests left for the time window.',
            schema: { type: 'integer' },
          },
        },
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object(
                    { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                    {
                      description:
                        'The basic response containing the unique ID of the request and the response status',
                    },
                  ),
                  Type.Object(
                    { message: Type.String() },
                    { description: 'The message specifies what is done' },
                  ),
                ]),
              ),
            ),
          },
        },
        description: 'An unexpected error occurred',
        headers: {
          'X-RateLimit-Limit': {
            description: 'Request limit per minute.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of requests left for the time window.',
            schema: { type: 'integer' },
          },
        },
      },
    },
    summary: 'Validate API key',
    tags: ['Validation'],
  }),
  (c) => { throw new Error('Not implemented') },
)
