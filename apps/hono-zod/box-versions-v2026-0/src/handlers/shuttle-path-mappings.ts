import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ShuttlePathMappingCreateRequestSchema,
  ShuttlePathMappingUpdateRequestSchema,
} from '../components'

export const shuttlePathMappingsHandler = new Hono()
  .get(
    '/shuttle_path_mappings',
    sValidator(
      'query',
      z.object({
        job_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_path_mappings',
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    sValidator('json', ShuttlePathMappingCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_path_mappings/:shuttle_path_mapping_id',
    sValidator('param', z.object({ shuttle_path_mapping_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_path_mappings/:shuttle_path_mapping_id',
    sValidator('param', z.object({ shuttle_path_mapping_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    sValidator('json', ShuttlePathMappingUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_path_mappings/:shuttle_path_mapping_id',
    sValidator('param', z.object({ shuttle_path_mapping_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
