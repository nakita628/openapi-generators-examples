import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ShuttleSubjectMappingCreateRequestSchema,
  ShuttleSubjectMappingUpdateRequestSchema,
} from '../components'

export const shuttleSubjectMappingsHandler = new Hono()
  .get(
    '/shuttle_subject_mappings',
    sValidator(
      'query',
      v.object({
        job_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_subject_mappings',
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    sValidator('json', ShuttleSubjectMappingCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_subject_mappings/:shuttle_subject_mapping_id',
    sValidator('param', v.object({ shuttle_subject_mapping_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_subject_mappings/:shuttle_subject_mapping_id',
    sValidator('param', v.object({ shuttle_subject_mapping_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    sValidator('json', ShuttleSubjectMappingUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_subject_mappings/:shuttle_subject_mapping_id',
    sValidator('param', v.object({ shuttle_subject_mapping_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
