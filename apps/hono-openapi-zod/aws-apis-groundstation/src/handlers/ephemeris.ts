import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  DependencyExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  EphemerisIdResponseSchema,
  OEMEphemerisSchema,
  TLEEphemerisSchema,
  DescribeEphemerisResponseSchema,
} from '../components'

export const ephemerisHandler = new Hono()
  .post(
    '/ephemeris',
    describeRoute({
      operationId: 'CreateEphemeris',
      description: 'Creates an Ephemeris with the specified <code>EphemerisData</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(EphemerisIdResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
      'json',
      z.object({
        enabled: z
          .boolean()
          .meta({
            description:
              '<p>Whether to set the ephemeris status to <code>ENABLED</code> after validation.</p> <p>Setting this to false will set the ephemeris status to <code>DISABLED</code> after validation.</p>',
          })
          .exactOptional(),
        ephemeris: z
          .object({
            oem: OEMEphemerisSchema.exactOptional(),
            tle: TLEEphemerisSchema.exactOptional(),
          })
          .meta({ description: 'Ephemeris data.' })
          .exactOptional(),
        expirationTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'An overall expiration time for the ephemeris in UTC, after which it will become <code>EXPIRED</code>.',
          })
          .exactOptional(),
        kmsKeyArn: z
          .string()
          .meta({
            description: 'The ARN of a KMS key used to encrypt the ephemeris in Ground Station.',
          })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .min(1)
          .max(256)
          .meta({
            description:
              'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
          }),
        priority: z
          .int()
          .min(1)
          .max(99999)
          .meta({
            description:
              '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
          })
          .exactOptional(),
        satelliteId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128)
          .meta({ description: 'AWS Ground Station satellite ID for this ephemeris.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Tags assigned to an ephemeris.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ephemeris/:ephemerisId',
    describeRoute({
      operationId: 'DescribeEphemeris',
      description: 'Describes an existing ephemeris.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeEphemerisResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        ephemerisId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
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
  .put(
    '/ephemeris/:ephemerisId',
    describeRoute({
      operationId: 'UpdateEphemeris',
      description: 'Updates an existing ephemeris',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(EphemerisIdResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        ephemerisId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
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
    validator(
      'json',
      z.object({
        enabled: z
          .boolean()
          .meta({
            description:
              'Whether the ephemeris is enabled or not. Changing this value will not require the ephemeris to be re-validated.',
          }),
        name: z
          .string()
          .regex(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .min(1)
          .max(256)
          .meta({
            description:
              'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
          })
          .exactOptional(),
        priority: z
          .int()
          .min(0)
          .max(99999)
          .meta({
            description:
              '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ephemeris/:ephemerisId',
    describeRoute({
      operationId: 'DeleteEphemeris',
      description: 'Deletes an ephemeris',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(EphemerisIdResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        ephemerisId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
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
