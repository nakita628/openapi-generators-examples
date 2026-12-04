import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IPListTypeSchema,
  IPListEntrySchema,
  ApiResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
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

export const iplistsHandler = new Hono()
  .get(
    '/iplists/:type',
    describeRoute({
      tags: ['IP Lists'],
      summary: 'Get IP list entries',
      description: 'Returns an array with one or more IP list entry',
      operationId: 'get_ip_list_entries',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(IPListEntrySchema))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ type: IPListTypeSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String()),
          from: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], { examples: ['ASC'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/iplists/:type',
    describeRoute({
      tags: ['IP Lists'],
      summary: 'Add a new IP list entry',
      description: 'Add an IP address or a CIDR network to a supported list',
      operationId: 'add_ip_list_entry',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              schema: { type: 'string' },
              description: 'URI of the newly created object',
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiResponseSchema)),
              example: { message: 'Entry added' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ type: IPListTypeSchema }))),
    validator('json', toStandardSchemaV1(IPListEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/iplists/:type/:ipornet',
    describeRoute({
      tags: ['IP Lists'],
      summary: 'Find entry by ipornet',
      description: 'Returns the entry with the given ipornet if it exists.',
      operationId: 'get_ip_list_by_ipornet',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IPListEntrySchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ type: IPListTypeSchema, ipornet: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/iplists/:type/:ipornet',
    describeRoute({
      tags: ['IP Lists'],
      summary: 'Update IP list entry',
      description: 'Updates an existing IP list entry',
      operationId: 'update_ip_list_entry',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiResponseSchema)),
              example: { message: 'Entry updated' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ type: IPListTypeSchema, ipornet: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(IPListEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/iplists/:type/:ipornet',
    describeRoute({
      tags: ['IP Lists'],
      summary: 'Delete IP list entry',
      description: 'Deletes an existing IP list entry',
      operationId: 'delete_ip_list_entry',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiResponseSchema)),
              example: { message: 'Entry deleted' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ type: IPListTypeSchema, ipornet: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
