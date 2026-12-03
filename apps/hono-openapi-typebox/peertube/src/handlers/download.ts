import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UUIDv4Schema, ShortUUIDSchema } from '../components'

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

export const downloadHandler = new Hono().get(
  '/download/videos/generate/:videoIdOrUUID',
  describeRoute({
    operationId: 'downloadVideoFile',
    tags: ['Video Download'],
    summary: 'Download video file',
    description:
      'Generate a mp4 container that contains at most 1 video stream and at most 1 audio stream. Mainly used to merge the HLS audio only video file and the HLS video only resolution file.',
    responses: {
      '200': { description: 'successful operation' },
      '403': {
        description:
          '**PeerTube >= 9.0** remote video that does not respect follow constraints (see `does_not_respect_follow_constraints` error code)',
      },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        videoIdOrUUID: Type.Union([
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        videoFileIds: Type.Array(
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
        videoFileToken: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
