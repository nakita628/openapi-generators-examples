import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DocGenTemplateCreateRequestSchema } from '../components'

export const docgenTemplatesHandler = new Hono()
  .get(
    '/docgen_templates',
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docgen_templates',
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    tbValidator('json', DocGenTemplateCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docgen_templates/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docgen_templates/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docgen_templates/:template_id/tags',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        template_version_id: Type.Optional(Type.String()),
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
