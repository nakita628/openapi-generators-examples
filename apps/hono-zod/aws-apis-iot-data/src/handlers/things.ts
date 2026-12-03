import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const thingsHandler = new Hono()
  .get(
    '/things/:thingName/shadow',
    sValidator(
      'param',
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/things/:thingName/shadow',
    sValidator(
      'param',
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        payload: z.string().meta({ description: 'The state information, in JSON format.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/things/:thingName/shadow',
    sValidator(
      'param',
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
