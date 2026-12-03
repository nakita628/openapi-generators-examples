import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BadRequestResponse,
  CreatedResponse,
  NotFoundResponse,
  SuccessResponse,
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

export const likesHandler = new Hono()
  .post(
    '/likes/playlists/:playlist_id',
    describeRoute({
      responses: {
        '200': SuccessResponse,
        '201': CreatedResponse,
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Likes a playlist.',
      tags: ['likes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Codec(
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
    '/likes/playlists/:playlist_id',
    describeRoute({
      responses: { '200': SuccessResponse, '400': BadRequestResponse, '404': NotFoundResponse },
      security: [{ AuthHeader: [] }],
      summary: 'Unlikes a playlist.',
      tags: ['likes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Codec(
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
    '/likes/tracks/:track_id',
    describeRoute({
      responses: {
        '200': SuccessResponse,
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Likes a track.',
      tags: ['likes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          track_id: Codec(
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
    '/likes/tracks/:track_id',
    describeRoute({
      responses: { '200': SuccessResponse, '400': BadRequestResponse, '404': NotFoundResponse },
      security: [{ AuthHeader: [] }],
      summary: 'Unlikes a track.',
      tags: ['likes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          track_id: Codec(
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
