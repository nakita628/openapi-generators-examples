import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ExportRecordingsBodySchema,
  ExportRecordingsCustomBodySchema,
  ExportRenameBodySchema,
} from '../components'

export const exportHandler = new Hono()
  .post(
    '/export/:camera_name/start/:start_time/end/:end_time',
    tbValidator(
      'param',
      Type.Object({
        camera_name: Type.Union([Type.String(), Type.Null()]),
        start_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        end_time: Codec(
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
    tbValidator('json', ExportRecordingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/export/:event_id/rename',
    tbValidator('param', Type.Object({ event_id: Type.String() })),
    tbValidator('json', ExportRenameBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/export/custom/:camera_name/start/:start_time/end/:end_time',
    tbValidator(
      'param',
      Type.Object({
        camera_name: Type.Union([Type.String(), Type.Null()]),
        start_time: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        end_time: Codec(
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
    tbValidator('json', ExportRecordingsCustomBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
