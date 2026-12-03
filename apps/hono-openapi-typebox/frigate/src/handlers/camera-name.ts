import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ExtensionSchema,
  HTTPValidationErrorSchema,
  MotionSearchRequestSchema,
  MotionSearchStartResponseSchema,
  MotionSearchStatusResponseSchema,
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

export const cameraNameHandler = new Hono()
  .get(
    '/:camera_name',
    describeRoute({
      tags: ['Media'],
      summary: 'Mjpeg Feed',
      description:
        "**Access:** Authenticated user with access to the referenced camera.\n\nAn MJPEG stream of the camera's latest processed frame, intended for debugging only. Every frame of every open stream is color converted, annotated, resized, and JPEG encoded in Frigate's main process, which adds load to the system and can slow down Frigate's processing. It is strictly not recommended to view this stream continuously, such as on a dashboard. For live viewing, use a go2rtc restream instead. The frame rate and resolution can be raised with the fps and height parameters, for example ?fps=10&height=1080, at the cost of additional load.",
      operationId: 'mjpeg_feed__camera_name__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fps: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '3' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          height: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '360' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          bbox: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          timestamp: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          zones: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          mask: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          motion: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          regions: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/ptz/info',
    describeRoute({
      tags: ['Media'],
      summary: 'Camera Ptz Info',
      operationId: 'camera_ptz_info__camera_name__ptz_info_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/latest.:extension',
    describeRoute({
      tags: ['Media'],
      summary: 'Latest Frame',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns the latest frame from the specified camera in the requested format (jpg, png, webp). Falls back to preview frames if the camera is offline.',
      operationId: 'latest_frame__camera_name__latest__extension__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          camera_name: Type.Union([Type.String(), Type.Null()]),
          extension: ExtensionSchema,
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          bbox: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          timestamp: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          zones: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          mask: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          motion: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          paths: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          regions: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          quality: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Null(),
              ],
              { default: 70 },
            ),
          ),
          height: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          store: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/recordings/:frame_time/snapshot.:format',
    describeRoute({
      tags: ['Media'],
      summary: 'Get Snapshot From Recording',
      operationId:
        'get_snapshot_from_recording__camera_name__recordings__frame_time__snapshot__format__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          camera_name: Type.Union([Type.String(), Type.Null()]),
          frame_time: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          format: Type.Union([Type.Literal('png'), Type.Literal('jpg')]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          height: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:camera_name/plus/:frame_time',
    describeRoute({
      tags: ['Media'],
      summary: 'Submit Recording Snapshot To Plus',
      operationId: 'submit_recording_snapshot_to_plus__camera_name__plus__frame_time__post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
      description: '**Access:** Admin role required.',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ camera_name: Type.String(), frame_time: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/start/:start_ts/end/:end_ts/clip.mp4',
    describeRoute({
      tags: ['Media'],
      summary: 'Recording Clip',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nFor iOS devices, use the master.m3u8 HLS link instead of clip.mp4. Safari does not reliably process progressive mp4 files.',
      operationId: 'recording_clip__camera_name__start__start_ts__end__end_ts__clip_mp4_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          camera_name: Type.Union([Type.String(), Type.Null()]),
          start_ts: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          end_ts: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/grid.jpg',
    describeRoute({
      tags: ['Media'],
      summary: 'Grid Snapshot',
      operationId: 'grid_snapshot__camera_name__grid_jpg_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          color: Type.Optional(Type.String({ default: 'green' })),
          font_scale: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0.5',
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
    '/:camera_name/region_grid',
    describeRoute({
      tags: ['Media'],
      summary: 'Clear Region Grid',
      description: '**Access:** Admin role required.\n\nClear the region grid for a camera.',
      operationId: 'clear_region_grid__camera_name__region_grid_delete',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ camera_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/start/:start_ts/end/:end_ts/preview.gif',
    describeRoute({
      tags: ['Media'],
      summary: 'Preview Gif',
      operationId: 'preview_gif__camera_name__start__start_ts__end__end_ts__preview_gif_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          camera_name: Type.Union([Type.String(), Type.Null()]),
          start_ts: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          end_ts: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_cache_age: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2592000' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/start/:start_ts/end/:end_ts/preview.mp4',
    describeRoute({
      tags: ['Media'],
      summary: 'Preview Mp4',
      operationId: 'preview_mp4__camera_name__start__start_ts__end__end_ts__preview_mp4_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          camera_name: Type.Union([Type.String(), Type.Null()]),
          start_ts: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          end_ts: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_cache_age: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '604800' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/:label/thumbnail.jpg',
    describeRoute({
      tags: ['Media'],
      summary: 'Label Thumbnail',
      operationId: 'label_thumbnail__camera_name___label__thumbnail_jpg_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          camera_name: Type.Union([Type.String(), Type.Null()]),
          label: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/:label/best.jpg',
    describeRoute({
      tags: ['Media'],
      summary: 'Label Thumbnail',
      operationId: 'label_thumbnail__camera_name___label__best_jpg_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          camera_name: Type.Union([Type.String(), Type.Null()]),
          label: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/:label/clip.mp4',
    describeRoute({
      tags: ['Media'],
      summary: 'Label Clip',
      operationId: 'label_clip__camera_name___label__clip_mp4_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          camera_name: Type.Union([Type.String(), Type.Null()]),
          label: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/:label/snapshot.jpg',
    describeRoute({
      tags: ['Media'],
      summary: 'Label Snapshot',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns the snapshot image from the latest event for the given camera and label combo',
      operationId: 'label_snapshot__camera_name___label__snapshot_jpg_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          camera_name: Type.Union([Type.String(), Type.Null()]),
          label: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:camera_name/search/motion',
    describeRoute({
      tags: ['Motion Search'],
      summary: 'Start motion search job',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nStarts an asynchronous search for significant motion changes within\n    a user-defined Region of Interest (ROI) over a specified time range. Returns a job_id\n    that can be used to poll for results.',
      operationId: 'start_motion_search__camera_name__search_motion_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MotionSearchStartResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]) })),
    ),
    validator('json', toStandardSchemaV1(MotionSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/search/motion/:job_id',
    describeRoute({
      tags: ['Motion Search'],
      summary: 'Get motion search job status',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns the status and results (if complete) of a motion search job.',
      operationId: 'get_motion_search_status_endpoint__camera_name__search_motion__job_id__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MotionSearchStatusResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          camera_name: Type.Union([Type.String(), Type.Null()]),
          job_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:camera_name/search/motion/:job_id/cancel',
    describeRoute({
      tags: ['Motion Search'],
      summary: 'Cancel motion search job',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nCancels an active motion search job if it is still processing.',
      operationId: 'cancel_motion_search_endpoint__camera_name__search_motion__job_id__cancel_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          camera_name: Type.Union([Type.String(), Type.Null()]),
          job_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/recordings/summary',
    describeRoute({
      tags: ['Recordings'],
      summary: 'Recordings Summary',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns hourly summary for recordings of given camera',
      operationId: 'recordings_summary__camera_name__recordings_summary_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ timezone: Type.Optional(Type.String({ default: 'UTC' })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/recordings/coverage',
    describeRoute({
      tags: ['Recordings'],
      summary: 'Recordings Coverage',
      description:
        "**Access:** Authenticated user with access to the referenced camera.\n\nReturns merged recording coverage spans plus codec compatibility.\n\ncodecs_compatible is false only when more than one known video codec\nappears across the range's rows, the case where the merged vod route\ndegrades to a single-stream manifest.",
      operationId: 'recordings_coverage__camera_name__recordings_coverage_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          before: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          timelines: Type.Optional(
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
  .get(
    '/:camera_name/recordings',
    describeRoute({
      tags: ['Recordings'],
      summary: 'Recordings',
      description:
        "**Access:** Authenticated user with access to the referenced camera.\n\nReturn specific camera recordings between the given 'after'/'end' times. If not provided the last hour will be used",
      operationId: 'recordings__camera_name__recordings_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          before: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
