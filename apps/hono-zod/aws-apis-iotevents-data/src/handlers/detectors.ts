import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeleteDetectorRequestSchema, UpdateDetectorRequestSchema } from '../components'

export const detectorsHandler = new Hono()
  .post(
    '/detectors/delete',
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
        detectors: z
          .array(DeleteDetectorRequestSchema)
          .min(1)
          .meta({ description: 'The list of one or more detectors to be deleted.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/detectors',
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
        detectors: z
          .array(UpdateDetectorRequestSchema)
          .min(1)
          .meta({
            description:
              'The list of detectors (instances) to update, along with the values to update.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detectors/:detectorModelName/keyValues/',
    sValidator(
      'param',
      z.object({
        detectorModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'query',
      z.object({
        keyValue: z
          .string()
          .regex(/^[a-zA-Z0-9\-_:]+$/)
          .min(1)
          .max(128)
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
  .get(
    '/detectors/:detectorModelName',
    sValidator(
      'param',
      z.object({
        detectorModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'query',
      z.object({
        stateName: z.string().min(1).max(128).exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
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
