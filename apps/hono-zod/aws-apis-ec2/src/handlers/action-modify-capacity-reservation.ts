import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionModifyCapacityReservationHandler = new Hono()
  .get(
    '/#Action=ModifyCapacityReservation',
    sValidator(
      'query',
      z.object({
        CapacityReservationId: z.string(),
        InstanceCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        EndDateType: z.enum(['unlimited', 'limited']).exactOptional(),
        Accept: z.stringbool().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        AdditionalInfo: z.string().exactOptional(),
        Action: z.literal('ModifyCapacityReservation'),
        Version: z.literal('2016-11-15'),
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
    '/#Action=ModifyCapacityReservation',
    sValidator(
      'query',
      z.object({
        Action: z.literal('ModifyCapacityReservation'),
        Version: z.literal('2016-11-15'),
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
