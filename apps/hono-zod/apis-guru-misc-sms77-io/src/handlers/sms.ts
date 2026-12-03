import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const smsHandler = new Hono().post(
  '/sms',
  sValidator(
    'query',
    z.object({
      text: z.string(),
      to: z.string(),
      from: z.string().exactOptional(),
      foreign_id: z
        .string()
        .regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/)
        .exactOptional(),
      label: z
        .string()
        .regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/)
        .exactOptional(),
      udh: z.string().exactOptional(),
      delay: z.string().exactOptional(),
      debug: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([z.literal(1), z.literal(0)]),
        )
        .default(0)
        .exactOptional(),
      no_reload: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([z.literal(1), z.literal(0)]),
        )
        .default(0)
        .exactOptional(),
      unicode: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([z.literal(1), z.literal(0)]),
        )
        .default(0)
        .exactOptional(),
      flash: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([z.literal(1), z.literal(0)]),
        )
        .default(0)
        .exactOptional(),
      utf8: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([z.literal(1), z.literal(0)]),
        )
        .default(0)
        .exactOptional(),
      details: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([z.literal(1), z.literal(0)]),
        )
        .default(0)
        .exactOptional(),
      return_msg_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([z.literal(1), z.literal(0)]),
        )
        .default(0)
        .exactOptional(),
      json: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([z.literal(1), z.literal(0)]),
        )
        .default(0)
        .exactOptional(),
      performance_tracking: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([z.literal(1), z.literal(0)]),
        )
        .default(0)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
