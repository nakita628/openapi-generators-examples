import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TypesIdSchema,
  TypesFieldSchema,
  TypesVersionTypeSchema,
  GlobalMtermvectorsOperationSchema,
} from '../components'

export const mtermvectorsHandler = new Hono()
  .get(
    '/_mtermvectors',
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          )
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
        field_statistics: z.stringbool().default(true).exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(GlobalMtermvectorsOperationSchema)
          .meta({ description: 'An array of existing or artificial documents.' })
          .exactOptional(),
        ids: z
          .array(TypesIdSchema)
          .meta({
            description:
              "A simplified syntax to specify documents by their ID if they're in the same index.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_mtermvectors',
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          )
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
        field_statistics: z.stringbool().default(true).exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Only to be used in query and path parameters, as the array form is actually a csv',
          })
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version_type: TypesVersionTypeSchema.exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(GlobalMtermvectorsOperationSchema)
          .meta({ description: 'An array of existing or artificial documents.' })
          .exactOptional(),
        ids: z
          .array(TypesIdSchema)
          .meta({
            description:
              "A simplified syntax to specify documents by their ID if they're in the same index.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
