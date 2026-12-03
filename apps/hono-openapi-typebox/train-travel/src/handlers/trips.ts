import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LinksSelfSchema,
  LinksPaginationSchema,
  TripSchema,
  WrapperCollectionSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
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

export const tripsHandler = new Hono().get(
  '/trips',
  describeRoute({
    summary: 'Get available train trips',
    description:
      'Returns a list of available train trips between the specified origin and destination stations on the given date, and allows for filtering by bicycle and dog allowances.',
    operationId: 'get-trips',
    tags: ['Trips'],
    responses: {
      '200': {
        description: 'A list of available train trips',
        headers: { RateLimit: { $ref: '#/components/headers/RateLimit' } },
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  WrapperCollectionSchema,
                  Type.Object({ data: Type.Optional(Type.Array(TripSchema)) }),
                  Type.Object({
                    links: Type.Optional(Type.Intersect([LinksSelfSchema, LinksPaginationSchema])),
                  }),
                ]),
              ),
            ),
            example: {
              data: [
                {
                  id: 'ea399ba1-6d95-433f-92d1-83f67b775594',
                  origin: 'efdbb9d1-02c2-4bc3-afb7-6788d8782b1e',
                  destination: 'b2e783e1-c824-4d63-b37a-d8d698862f1d',
                  departure_time: '2024-02-01T10:00:00Z',
                  arrival_time: '2024-02-01T16:00:00Z',
                  price: 50,
                  operator: 'Deutsche Bahn',
                  bicycles_allowed: true,
                  dogs_allowed: true,
                },
                {
                  id: '4d67459c-af07-40bb-bb12-178dbb88e09f',
                  origin: 'b2e783e1-c824-4d63-b37a-d8d698862f1d',
                  destination: 'efdbb9d1-02c2-4bc3-afb7-6788d8782b1e',
                  departure_time: '2024-02-01T12:00:00Z',
                  arrival_time: '2024-02-01T18:00:00Z',
                  price: 50,
                  operator: 'SNCF',
                  bicycles_allowed: true,
                  dogs_allowed: true,
                },
              ],
              links: {
                self: 'https://api.example.com/trips?origin=efdbb9d1-02c2-4bc3-afb7-6788d8782b1e&destination=b2e783e1-c824-4d63-b37a-d8d698862f1d&date=2024-02-01',
                next: 'https://api.example.com/trips?origin=efdbb9d1-02c2-4bc3-afb7-6788d8782b1e&destination=b2e783e1-c824-4d63-b37a-d8d698862f1d&date=2024-02-01&page=2',
              },
            },
          },
          'application/xml': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  WrapperCollectionSchema,
                  Type.Object({ data: Type.Optional(Type.Array(TripSchema)) }),
                  Type.Object({
                    links: Type.Optional(Type.Intersect([LinksSelfSchema, LinksPaginationSchema])),
                  }),
                ]),
              ),
            ),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '429': TooManyRequestsResponse,
      '500': InternalServerErrorResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        origin: Type.String({ format: 'uuid' }),
        destination: Type.String({ format: 'uuid' }),
        date: Type.String({ format: 'date-time' }),
        bicycles: Type.Optional(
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
        dogs: Type.Optional(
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
