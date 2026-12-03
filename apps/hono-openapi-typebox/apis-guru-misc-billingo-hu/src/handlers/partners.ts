import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PartnerSchema,
  PartnerListSchema,
  PartnerUpsertSchema,
  BadRequestResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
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

export const partnersHandler = new Hono()
  .get(
    '/partners',
    describeRoute({
      description:
        'Returns a list of your partners. The partners are returned sorted by creation date, with the most recent partners appearing first.',
      operationId: 'ListPartner',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PartnerListSchema)) },
          },
          description: 'Success response',
          headers: {
            'Retry-After': {
              description: 'How many seconds you have to wait before making new request.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'The timestamp at which the current rate limit window resets.',
              schema: { format: 'int32', type: 'integer' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '422': UnprocessableEntityResponse,
        '500': ServerErrorResponse,
      },
      summary: 'List all partners',
      tags: ['Partner'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partners',
    describeRoute({
      description: 'Create a new partner. Returns a partner object if the create is succeded.',
      operationId: 'CreatePartner',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PartnerSchema)) } },
          description: 'Partner created successfully.',
          headers: {
            'Retry-After': {
              description: 'How many seconds you have to wait before making new request.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'The timestamp at which the current rate limit window resets.',
              schema: { format: 'int32', type: 'integer' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
        '500': ServerErrorResponse,
      },
      summary: 'Create a partner',
      tags: ['Partner'],
    }),
    validator('json', toStandardSchemaV1(PartnerUpsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/partners/:id',
    describeRoute({
      description: 'Retrieves the details of an existing partner.',
      operationId: 'GetPartner',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PartnerSchema)) } },
          description: 'Success response',
          headers: {
            'Retry-After': {
              description: 'How many seconds you have to wait before making new request.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'The timestamp at which the current rate limit window resets.',
              schema: { format: 'int32', type: 'integer' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
        '500': ServerErrorResponse,
      },
      summary: 'Retrieve a partner',
      tags: ['Partner'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/partners/:id',
    describeRoute({
      description:
        'Update an existing partner. Returns a partner object if the update is succeded.',
      operationId: 'UpdatePartner',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PartnerSchema)) } },
          description: 'Partner updated successfully.',
          headers: {
            'Retry-After': {
              description: 'How many seconds you have to wait before making new request.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'The timestamp at which the current rate limit window resets.',
              schema: { format: 'int32', type: 'integer' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
        '500': ServerErrorResponse,
      },
      summary: 'Update a partner',
      tags: ['Partner'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PartnerUpsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/partners/:id',
    describeRoute({
      description: 'Delete an existing partner.',
      operationId: 'DeletePartner',
      responses: {
        '204': {
          description: 'Partner deleted successfully.',
          headers: {
            'Retry-After': {
              description: 'How many seconds you have to wait before making new request.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'The timestamp at which the current rate limit window resets.',
              schema: { format: 'int32', type: 'integer' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
      summary: 'Delete a partner',
      tags: ['Partner'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
