import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PhotoResultSchema } from '../components'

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

export const photosHandler = new Hono()
  .post(
    '/photos',
    describeRoute({
      operationId: 'upload_photo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PhotoResultSchema)) },
          },
          description: 'Photo created.',
        },
        '400': { description: 'Invalid photo.' },
      },
      summary: 'Create a photo',
      tags: ['photos'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          device_pixel_ratio: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          photo: Type.String({ description: 'Photo to upload.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/photos/multiple',
    describeRoute({
      operationId: 'get_photos_by_ids',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PhotoResultSchema))),
            },
          },
          description: 'The photos.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      summary: 'Retrieve multiple photos',
      tags: ['photos'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          photo_ids: Type.String(),
          device_pixel_ratio: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/photos/:photo_id',
    describeRoute({
      operationId: 'delete_photo',
      responses: {
        '200': { description: 'Photo deleted.' },
        '400': { description: 'Invalid photo.' },
        '403': { description: "The user doesn't have permission to delete the photo." },
        '404': { description: 'Photo not found.' },
      },
      summary: 'Delete a photo',
      tags: ['photos'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ photo_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/photos/:photo_id/rotate',
    describeRoute({
      operationId: 'rotate_photo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PhotoResultSchema)) },
          },
          description: 'Photo rotated.',
        },
        '400': { description: 'Invalid photo.' },
        '403': { description: "The user doesn't have permission to rotate the photo." },
        '404': { description: 'Photo not found.' },
      },
      summary: 'Rotate a photo',
      tags: ['photos'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ photo_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          degrees: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          device_pixel_ratio: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
