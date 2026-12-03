import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CollectionResponseWithTotalUrlMappingForwardPagingSchema,
  UrlMappingSchema,
  UrlMappingCreateRequestBodySchema,
  ErrorResponse,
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

export const cmsHandler = new Hono()
  .get(
    '/cms/url-redirects/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'List URL Redirects',
      description:
        'Retrieve a list of URL redirects in your HubSpot account. This endpoint allows you to filter redirects based on their creation or update timestamps, and sort the results. It supports pagination and can include archived redirects if specified.',
      operationId: 'get-/cms/url-redirects/2026-09_/cms/url-redirects/v3',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponseWithTotalUrlMappingForwardPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          createdAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
          updatedAfter: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedBefore: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/url-redirects/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create URL Redirect',
      description:
        'Create a new URL redirect in your HubSpot account. This endpoint allows you to define the destination URL, redirect style, and route prefix for the redirect. It is useful for managing URL redirections and ensuring that users are directed to the correct pages.',
      operationId: 'post-/cms/url-redirects/2026-09_/cms/url-redirects/v3',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UrlMappingSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator('json', toStandardSchemaV1(UrlMappingCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/url-redirects/2026-09/url-mappings',
    describeRoute({
      tags: ['Basic'],
      summary: 'List URL Mappings',
      description:
        'Retrieve a list of URL mappings for redirects in your HubSpot account. This endpoint allows you to access all URL mappings, which can be useful for managing and auditing redirects. The response includes details about each URL mapping, such as the destination and route prefix.',
      operationId:
        'get-/cms/url-redirects/2026-09/url-mappings_/cms/url-redirects/2026-03/url-mappings',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            '*/*': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(UrlMappingSchema, { examples: [null] })),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/url-redirects/2026-09/url-mappings',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create URL Mapping',
      description:
        'Create a new URL mapping in your HubSpot account. This endpoint allows you to define a new URL redirect rule by specifying the route prefix, destination URL, and redirect style. The request body must include these required fields to successfully create a URL mapping.',
      operationId:
        'post-/cms/url-redirects/2026-09/url-mappings_/cms/url-redirects/2026-03/url-mappings',
      responses: { default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/url-redirects/2026-09/url-mappings/:id',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve URL Mapping',
      description:
        'Retrieve a specific URL mapping by its unique identifier. This endpoint is useful for obtaining details about a particular URL redirect configuration within your HubSpot account. It requires the unique ID of the URL mapping to be specified in the path.',
      operationId:
        'get-/cms/url-redirects/2026-09/url-mappings/{id}_/cms/url-redirects/2026-03/url-mappings/{id}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(UrlMappingSchema)), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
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
  .delete(
    '/cms/url-redirects/2026-09/url-mappings/:id',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete',
      description:
        'Delete a specific URL mapping in your HubSpot account using its unique identifier. This operation is useful for removing outdated or incorrect URL redirects. Ensure you have the necessary permissions to perform this action.',
      operationId:
        'delete-/cms/url-redirects/2026-09/url-mappings/{id}_/cms/url-redirects/2026-03/url-mappings/{id}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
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
  .get(
    '/cms/url-redirects/2026-09/:urlRedirectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get details for a redirect',
      description: 'Returns the details for a single existing URL redirect by ID.',
      operationId: 'get-/cms/url-redirects/2026-09/{urlRedirectId}_getById',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UrlMappingSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ urlRedirectId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/url-redirects/2026-09/:urlRedirectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete a redirect',
      description: 'Delete one existing redirect, so it is no longer mapped.',
      operationId: 'delete-/cms/url-redirects/2026-09/{urlRedirectId}_archive',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ urlRedirectId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/url-redirects/2026-09/:urlRedirectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update a redirect',
      description: 'Updates the settings for an existing URL redirect.',
      operationId: 'patch-/cms/url-redirects/2026-09/{urlRedirectId}_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UrlMappingSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['content'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ urlRedirectId: Type.String({ examples: [null] }) })),
    ),
    validator('json', toStandardSchemaV1(UrlMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
