import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const smsHandler = new Hono().post(
  '/sms',
  describeRoute({
    operationId: 'Sms',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                balance: z.float32().exactOptional(),
                debug: z.string().exactOptional(),
                messages: z
                  .array(
                    z.object({
                      encoding: z.string().exactOptional(),
                      error: z.string().exactOptional(),
                      error_text: z.string().exactOptional(),
                      id: z.string().exactOptional(),
                      messages: z.array(z.string()).exactOptional(),
                      parts: z.int().exactOptional(),
                      price: z.int().exactOptional(),
                      recipient: z.string().exactOptional(),
                      sender: z.string().exactOptional(),
                      success: z.boolean().exactOptional(),
                      text: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                sms_type: z.enum(['economy', 'direct']).exactOptional(),
                success: z.string().exactOptional(),
                total_price: z.float32().exactOptional(),
              }),
            ),
          },
          'text/plain': {
            schema: resolver(
              z.object({
                balance: z.float32().exactOptional(),
                debug: z.string().exactOptional(),
                messages: z
                  .array(
                    z.object({
                      encoding: z.string().exactOptional(),
                      error: z.string().exactOptional(),
                      error_text: z.string().exactOptional(),
                      id: z.string().exactOptional(),
                      messages: z.array(z.string()).exactOptional(),
                      parts: z.int().exactOptional(),
                      price: z.int().exactOptional(),
                      recipient: z.string().exactOptional(),
                      sender: z.string().exactOptional(),
                      success: z.boolean().exactOptional(),
                      text: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                sms_type: z.enum(['economy', 'direct']).exactOptional(),
                success: z.string().exactOptional(),
                total_price: z.float32().exactOptional(),
              }),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['sms'],
  }),
  validator(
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
