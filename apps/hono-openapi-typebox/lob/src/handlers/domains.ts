import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  DomainResponseSchema,
  DomainDeleteSchema,
  DomainsResponseSchema,
  DomainsSchema,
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
    '/domains/:domain_id',
    describeRoute({
      operationId: 'domain_get',
      summary: 'Retrieve a domain',
      description: 'Retrieve details for a single domain.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns domain related details.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DomainResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:domain_id',
    describeRoute({
      operationId: 'domain_delete',
      summary: 'Delete a Domain',
      description:
        'Delete a registered domain. This operation can only be performed if all associated links with the domain are deleted.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns the deleted link object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DomainDeleteSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains',
    describeRoute({
      operationId: 'domain_list',
      summary: 'List all domains',
      description: 'Retrieve a list of all created domains.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns a list of all domains.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DomainsResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
          'before/after': Type.Optional(
            Type.Intersect([
              Type.Object({
                before: Type.Optional(
                  Type.String({
                    description:
                      'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  }),
                ),
                after: Type.Optional(
                  Type.String({
                    description:
                      'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  }),
                ),
              }),
              Type.Union([Type.Any(), Type.Any()]),
            ]),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('configured'), Type.Literal('not_configured')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains',
    describeRoute({
      operationId: 'domain_create',
      summary: 'Create Domain',
      description: 'Add a new custom domain that can be used to create custom links.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns a domain object with details.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DomainResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: {
                error: { code: 'invalid', message: 'domain is required', status_code: 422 },
              },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(DomainsSchema)),
    validator('form', toStandardSchemaV1(DomainsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
