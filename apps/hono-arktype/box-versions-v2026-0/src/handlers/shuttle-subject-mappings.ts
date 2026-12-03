import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ShuttleSubjectMappingCreateRequestSchema,
  ShuttleSubjectMappingUpdateRequestSchema,
} from '../components'

export const shuttleSubjectMappingsHandler = new Hono()
  .get(
    '/shuttle_subject_mappings',
    sValidator(
      'query',
      type({
        job_id: 'string',
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_subject_mappings',
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    sValidator('json', ShuttleSubjectMappingCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_subject_mappings/:shuttle_subject_mapping_id',
    sValidator('param', type({ shuttle_subject_mapping_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_subject_mappings/:shuttle_subject_mapping_id',
    sValidator('param', type({ shuttle_subject_mapping_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    sValidator('json', ShuttleSubjectMappingUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_subject_mappings/:shuttle_subject_mapping_id',
    sValidator('param', type({ shuttle_subject_mapping_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
