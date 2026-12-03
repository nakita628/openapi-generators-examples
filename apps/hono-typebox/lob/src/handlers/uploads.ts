import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CmpIdSchema,
  UploadWritableSchema,
  UplIdSchema,
  UploadUpdatableSchema,
  ExIdSchema,
} from '../components'

export const uploadsHandler = new Hono()
  .get(
    '/uploads',
    tbValidator('query', Type.Object({ campaignId: Type.Optional(CmpIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/uploads', tbValidator('json', UploadWritableSchema), (c) => { throw new Error('Not implemented') })
  .get('/uploads/:upl_id', tbValidator('param', Type.Object({ upl_id: UplIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/uploads/:upl_id', tbValidator('param', Type.Object({ upl_id: UplIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/uploads/:upl_id',
    tbValidator('param', Type.Object({ upl_id: UplIdSchema })),
    tbValidator('json', UploadUpdatableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/:upl_id/file',
    tbValidator('param', Type.Object({ upl_id: UplIdSchema })),
    tbValidator('form', Type.Object({ file: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/:upl_id/exports',
    tbValidator('param', Type.Object({ upl_id: UplIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        type: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('failures'), Type.Literal('successes')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:upl_id/report',
    tbValidator('param', Type.Object({ upl_id: UplIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([
            Type.Literal('Validated'),
            Type.Literal('Failed'),
            Type.Literal('Processing'),
          ]),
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
    '/uploads/:upl_id/exports/:ex_id',
    tbValidator('param', Type.Object({ upl_id: UplIdSchema, ex_id: ExIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
