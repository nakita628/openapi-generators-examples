import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiCoreDtoDomainsDomainSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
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

export const domainsHandler = new Hono()
  .get(
    '/domains',
    describeRoute({
      deprecated: false,
      operationId: 'Domains_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
                ),
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve a list of domains',
      tags: ['Domains'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('system'),
                Type.Literal('go'),
                Type.Literal('personal'),
                Type.Literal('dedicated'),
              ],
              { default: 'system' },
            ),
          ),
          name: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains',
    describeRoute({
      deprecated: false,
      operationId: 'Domains_Put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Create a domain',
      tags: ['Domains'],
    }),
    validator('json', toStandardSchemaV1(ApiCoreDtoDomainsDomainSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          custom404: Type.Optional(Type.String()),
          customHomepage: Type.Optional(Type.String()),
          id: Type.Optional(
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
          name: Type.Optional(Type.String()),
          type: Type.Optional(
            Type.Union([
              Type.Literal('System'),
              Type.Literal('Go'),
              Type.Literal('Dedicated'),
              Type.Literal('Personal'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/count',
    describeRoute({
      deprecated: false,
      operationId: 'Domains_Count',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesCountResponceSchema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve count of domains',
      tags: ['Domains'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('system'),
                Type.Literal('go'),
                Type.Literal('personal'),
                Type.Literal('dedicated'),
              ],
              { default: 'system' },
            ),
          ),
          name: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:id',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoDomainsDomainSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreDtoDomainsDomainSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ApiCoreDtoDomainsDomainSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ApiCoreDtoDomainsDomainSchema)) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get a domain',
      tags: ['Domains'],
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
  .post(
    '/domains/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Domains_Update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Update a domain',
      tags: ['Domains'],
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
    validator('json', toStandardSchemaV1(ApiCoreDtoDomainsDomainSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          custom404: Type.Optional(Type.String()),
          customHomepage: Type.Optional(Type.String()),
          id: Type.Optional(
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
          name: Type.Optional(Type.String()),
          type: Type.Optional(
            Type.Union([
              Type.Literal('System'),
              Type.Literal('Go'),
              Type.Literal('Dedicated'),
              Type.Literal('Personal'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Domains_Delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApiCoreResponsesEntityUriSystemInt64Schema)),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Delete a domain',
      tags: ['Domains'],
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
