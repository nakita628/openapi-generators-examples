import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateOrUpdateTemplateRequestSchema,
  GeneratePDFPayloadSchema,
  PreviewModelSchema,
} from '../components'

export const designerHandler = new Hono()
  .get(
    '/designer/templates/',
    tbValidator(
      'query',
      Type.Object({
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/designer/templates/', tbValidator('json', CreateOrUpdateTemplateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/designer/templates/preview', tbValidator('json', PreviewModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/designer/templates/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/designer/templates/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CreateOrUpdateTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/designer/templates/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/designer/templates/:id/generate',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', GeneratePDFPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
