import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TrackListSchema,
  TrackResponseSchema,
  InternalErrorResponse,
  UnauthorizedResponse,
  BadRequestResponse,
  ForbiddenResponse,
  NotFoundResponse,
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

export const tracksHandler = new Hono()
  .get(
    '/tracks',
    describeRoute({
      operationId: 'listTracks',
      tags: ['tracks'],
      summary: 'List tracks',
      description:
        'Tracks in the libraries the caller can access, with the extras named in `include`. Tracks whose file is missing are not listed.',
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A page of tracks.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TrackListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
                (value) => Number(value) <= 2000,
                () => 'must be <= 2000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String({ maxLength: 512 })),
          seed: Type.Optional(Type.String({ pattern: '^[A-Za-z0-9_-]{1,64}$' })),
          ids: Type.Optional(Type.Array(Type.String({ maxLength: 64 }), { maxItems: 200 })),
          include: Type.Optional(Type.Array(Type.String({ maxLength: 64 }), { maxItems: 32 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracks/:id',
    describeRoute({
      operationId: 'getTrack',
      tags: ['tracks'],
      summary: 'Get a track',
      description:
        'One track, with the extras named in `include`. A track in a library the caller cannot access, or whose file is missing, answers 404.',
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'The track.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TrackResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ maxLength: 64 }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String({ maxLength: 64 }), { maxItems: 32 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
