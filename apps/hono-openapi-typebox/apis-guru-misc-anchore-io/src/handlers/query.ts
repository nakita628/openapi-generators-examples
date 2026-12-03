import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiErrorResponseSchema,
  PaginatedImageListSchema,
  PaginatedVulnerabilityListSchema,
  PaginatedVulnerableImageListSchema,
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

export const queryHandler = new Hono()
  .get(
    '/query/images/by_package',
    describeRoute({
      description: 'Filterable query interface to search for images containing specified package',
      operationId: 'query_images_by_package',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaginatedImageListSchema)) },
          },
          description: 'Image listing',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Bad filter parameters',
        },
      },
      summary: 'List of images containing given package',
      tags: ['Query'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          package_type: Type.Optional(Type.String()),
          version: Type.Optional(Type.String()),
          page: Type.Optional(Type.String()),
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
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/images/by_vulnerability',
    describeRoute({
      description:
        'Returns a listing of images and their respective packages vulnerable to the given vulnerability ID',
      operationId: 'query_images_by_vulnerability',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedVulnerableImageListSchema)),
            },
          },
          description: 'Image lookup success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Invalid filter parameters',
        },
      },
      summary: 'List images vulnerable to the specific vulnerability ID.',
      tags: ['Query'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          vulnerability_id: Type.String(),
          namespace: Type.Optional(Type.String()),
          affected_package: Type.Optional(Type.String()),
          severity: Type.Optional(
            Type.Union([
              Type.Literal('Unknown'),
              Type.Literal('Negligible'),
              Type.Literal('Low'),
              Type.Literal('Medium'),
              Type.Literal('High'),
              Type.Literal('Critical'),
            ]),
          ),
          vendor_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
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
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/vulnerabilities',
    describeRoute({
      description:
        'List (w/filters) vulnerability records known by the system, with affected packages information if present',
      operationId: 'query_vulnerabilities',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedVulnerabilityListSchema)),
            },
          },
          description: 'Vulnerability listing paginated',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Invalid filter parameters',
        },
      },
      summary: 'Listing information about given vulnerability',
      tags: ['Query'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Array(Type.String()),
          affected_package: Type.Optional(Type.String()),
          affected_package_version: Type.Optional(Type.String()),
          page: Type.Optional(Type.String({ default: '1' })),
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
          namespace: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
