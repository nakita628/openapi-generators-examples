import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TypesFieldSchema,
  TypesExpandWildcardSchema,
  TypesLevelSchema,
  TypesCommonStatsFlagSchema,
} from '../components'

export const statsHandler = new Hono()
  .get(
    '/_stats',
    sValidator(
      'query',
      z.object({
        completion_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        fielddata_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        forbid_closed_indices: z.stringbool().default(true).exactOptional(),
        groups: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        include_auto_calibration: z.stringbool().default(false).exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        level: TypesLevelSchema.default('indices').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_stats/:metric',
    sValidator(
      'param',
      z.object({
        metric: z.union([
          TypesCommonStatsFlagSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesCommonStatsFlagSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        completion_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        fielddata_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        forbid_closed_indices: z.stringbool().default(true).exactOptional(),
        groups: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        include_auto_calibration: z.stringbool().default(false).exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        level: TypesLevelSchema.default('indices').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
