import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { MediaUploadCreateRequestSchema } from '../components'

export const mediaHandler = new Hono()
  .get(
    '/media',
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/media', tbValidator('json', MediaUploadCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/media/:media_id',
    tbValidator('param', Type.Object({ media_id: Type.String({ pattern: '^\\d+$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
