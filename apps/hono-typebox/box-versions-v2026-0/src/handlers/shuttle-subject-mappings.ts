import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ShuttleSubjectMappingCreateRequestSchema,
  ShuttleSubjectMappingUpdateRequestSchema,
} from '../components'

export const shuttleSubjectMappingsHandler = new Hono()
  .get(
    '/shuttle_subject_mappings',
    tbValidator(
      'query',
      Type.Object({
        job_id: Type.String(),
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
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_subject_mappings',
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    tbValidator('json', ShuttleSubjectMappingCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_subject_mappings/:shuttle_subject_mapping_id',
    tbValidator('param', Type.Object({ shuttle_subject_mapping_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_subject_mappings/:shuttle_subject_mapping_id',
    tbValidator('param', Type.Object({ shuttle_subject_mapping_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    tbValidator('json', ShuttleSubjectMappingUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_subject_mappings/:shuttle_subject_mapping_id',
    tbValidator('param', Type.Object({ shuttle_subject_mapping_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
