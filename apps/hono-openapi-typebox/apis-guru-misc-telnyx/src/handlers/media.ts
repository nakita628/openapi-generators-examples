import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UpdateMediaRequestSchema,
  UploadMediaRequestSchema,
  GenericErrorResponseResponse,
  ListMediaResponseResponse,
  MediaDownloadResponseResponse,
  MediaResponseResponse,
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

export const mediaHandler = new Hono()
  .get(
    '/media',
    describeRoute({
      description: 'Returns a list of stored media files.',
      operationId: 'listMedia',
      responses: { '200': ListMediaResponseResponse, default: GenericErrorResponseResponse },
      summary: 'List uploaded media',
      tags: ['Media Storage API'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media',
    describeRoute({
      description: 'Upload media file to Telnyx so it can be used with other Telnyx services',
      operationId: 'createMedia',
      responses: { '201': MediaResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Upload media',
      tags: ['Media Storage API'],
    }),
    validator('json', toStandardSchemaV1(UploadMediaRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            media: Type.String({
              description: 'The file you want to upload. The maximum allowed size is 20 MB.',
            }),
            media_name: Type.Optional(
              Type.String({
                description: 'The unique identifier of a file.',
                examples: ['my_file'],
              }),
            ),
            ttl_secs: Type.Optional(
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
          },
          { examples: [{ media: 'string($binary)', media_name: 'my-file', ttl_secs: 86400 }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:media_name',
    describeRoute({
      description: 'Returns the information about a stored media file.',
      operationId: 'getMedia',
      responses: { '200': MediaResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve stored media',
      tags: ['Media Storage API'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ media_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/media/:media_name',
    describeRoute({
      description: 'Updates a stored media file.',
      operationId: 'updateMedia',
      responses: { '200': MediaResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Update stored media',
      tags: ['Media Storage API'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ media_name: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateMediaRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            media: Type.Optional(
              Type.String({
                description: 'The file you want to upload. The maximum allowed size is 20 MB.',
              }),
            ),
            ttl_secs: Type.Optional(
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
          },
          { examples: [{ media: 'string($binary)', ttl_secs: 86400 }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media/:media_name',
    describeRoute({
      description: 'Deletes a stored media file.',
      operationId: 'deleteMedia',
      responses: {
        '204': { description: 'The media was deleted successfully.' },
        default: GenericErrorResponseResponse,
      },
      summary: 'Deletes stored media',
      tags: ['Media Storage API'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ media_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:media_name/download',
    describeRoute({
      description: 'Downloads a stored media file.',
      operationId: 'downloadMedia',
      responses: { '200': MediaDownloadResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Download stored media',
      tags: ['Media Storage API'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ media_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
