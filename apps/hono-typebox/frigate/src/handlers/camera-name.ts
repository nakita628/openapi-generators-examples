import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ExtensionSchema, MotionSearchRequestSchema } from '../components'

export const cameraNameHandler = new Hono()
  .get(
    '/:camera_name',
    tbValidator('param', Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/ptz/info',
    tbValidator('param', Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/latest.:extension',
    tbValidator(
      'param',
      Type.Object({
        camera_name: Type.Union([Type.String(), Type.Null()]),
        extension: ExtensionSchema,
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/recordings/:frame_time/snapshot.:format',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:camera_name/plus/:frame_time',
    tbValidator('param', Type.Object({ camera_name: Type.String(), frame_time: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/start/:start_ts/end/:end_ts/clip.mp4',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/grid.jpg',
    tbValidator('param', Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:camera_name/region_grid',
    tbValidator('param', Type.Object({ camera_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/start/:start_ts/end/:end_ts/preview.gif',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/start/:start_ts/end/:end_ts/preview.mp4',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/:label/thumbnail.jpg',
    tbValidator(
      'param',
      Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]), label: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/:label/best.jpg',
    tbValidator(
      'param',
      Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]), label: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/:label/clip.mp4',
    tbValidator(
      'param',
      Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]), label: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/:label/snapshot.jpg',
    tbValidator(
      'param',
      Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]), label: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:camera_name/search/motion',
    tbValidator('param', Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]) })),
    tbValidator('json', MotionSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/search/motion/:job_id',
    tbValidator(
      'param',
      Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]), job_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:camera_name/search/motion/:job_id/cancel',
    tbValidator(
      'param',
      Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]), job_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/recordings/summary',
    tbValidator('param', Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]) })),
    tbValidator('query', Type.Object({ timezone: Type.Optional(Type.String({ default: 'UTC' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/recordings/coverage',
    tbValidator('param', Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:camera_name/recordings',
    tbValidator('param', Type.Object({ camera_name: Type.Union([Type.String(), Type.Null()]) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
