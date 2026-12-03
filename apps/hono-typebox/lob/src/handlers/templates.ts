import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  DateFilterSchema,
  MetadataSchema,
  TmplIdSchema,
  VrsnIdSchema,
  TemplateVersionWritableSchema,
  TemplateVersionUpdatableSchema,
  TemplateUpdateSchema,
  TemplateWritableSchema,
} from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates/:tmpl_id/versions/:vrsn_id',
    tbValidator('param', Type.Object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:tmpl_id/versions/:vrsn_id',
    tbValidator('param', Type.Object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    tbValidator('json', TemplateVersionUpdatableSchema),
    tbValidator('form', TemplateVersionUpdatableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:tmpl_id/versions/:vrsn_id',
    tbValidator('param', Type.Object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:tmpl_id/versions',
    tbValidator('param', Type.Object({ tmpl_id: TmplIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
        'before/after': Type.Optional(
          Type.Intersect([
            Type.Object({
              before: Type.Optional(
                Type.String({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Type.Optional(
                Type.String({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }),
            Type.Union([Type.Any(), Type.Any()]),
          ]),
        ),
        include: Type.Optional(Type.Array(Type.String())),
        date_created: Type.Optional(DateFilterSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:tmpl_id/versions',
    tbValidator('param', Type.Object({ tmpl_id: TmplIdSchema })),
    tbValidator('json', TemplateVersionWritableSchema),
    tbValidator('form', TemplateVersionWritableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:tmpl_id',
    tbValidator('param', Type.Object({ tmpl_id: TmplIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:tmpl_id',
    tbValidator('param', Type.Object({ tmpl_id: TmplIdSchema })),
    tbValidator('json', TemplateUpdateSchema),
    tbValidator('form', TemplateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:tmpl_id',
    tbValidator('param', Type.Object({ tmpl_id: TmplIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
        'before/after': Type.Optional(
          Type.Intersect([
            Type.Object({
              before: Type.Optional(
                Type.String({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Type.Optional(
                Type.String({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }),
            Type.Union([Type.Any(), Type.Any()]),
          ]),
        ),
        include: Type.Optional(Type.Array(Type.String())),
        date_created: Type.Optional(DateFilterSchema),
        metadata: Type.Optional(MetadataSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    tbValidator('json', TemplateWritableSchema),
    tbValidator('form', TemplateWritableSchema),
    (c) => { throw new Error('Not implemented') },
  )
