import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StatesSchema, StateNameSchema } from '../components'

export const analysisHandler = new Hono()
  .get(
    '/analysis/detector-models/:analysisId',
    sValidator('param', z.object({ analysisId: z.string() })),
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
    '/analysis/detector-models/:analysisId/results',
    sValidator('param', z.object({ analysisId: z.string() })),
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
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
  .post(
    '/analysis/detector-models/',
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
        detectorModelDefinition: z
          .object({
            states: z
              .intersection(
                StatesSchema,
                z.any().meta({ description: 'Information about the states of the detector.' }),
              )
              .exactOptional(),
            initialStateName: z
              .intersection(
                StateNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The state that is entered at the creation of each detector (instance).',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that defines how a detector operates.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
