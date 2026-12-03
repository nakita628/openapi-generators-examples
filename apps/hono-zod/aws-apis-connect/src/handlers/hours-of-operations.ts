import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagValueSchema, HoursOfOperationConfigSchema } from '../components'

export const hoursOfOperationsHandler = new Hono()
  .put(
    '/hours-of-operations/:InstanceId',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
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
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({ description: 'The name of the hours of operation.' }),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The description of the hours of operation.' })
          .exactOptional(),
        TimeZone: z.string().meta({ description: 'The time zone of the hours of operation.' }),
        Config: z
          .array(HoursOfOperationConfigSchema)
          .min(0)
          .max(100)
          .meta({
            description:
              'Configuration information for the hours of operation: day, start time, and end time.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hours-of-operations/:InstanceId/:HoursOfOperationId',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), HoursOfOperationId: z.string() }),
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
    '/hours-of-operations/:InstanceId/:HoursOfOperationId',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), HoursOfOperationId: z.string() }),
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
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({ description: 'The name of the hours of operation.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(250)
          .meta({ description: 'The description of the hours of operation.' })
          .exactOptional(),
        TimeZone: z
          .string()
          .meta({ description: 'The time zone of the hours of operation.' })
          .exactOptional(),
        Config: z
          .array(HoursOfOperationConfigSchema)
          .min(0)
          .max(100)
          .meta({ description: 'Configuration information of the hours of operation.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hours-of-operations/:InstanceId/:HoursOfOperationId',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), HoursOfOperationId: z.string() }),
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
