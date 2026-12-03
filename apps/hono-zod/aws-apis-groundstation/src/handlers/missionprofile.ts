import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema, DataflowEdgeSchema, KeyAliasArnSchema, KeyArnSchema } from '../components'

export const missionprofileHandler = new Hono()
  .get(
    '/missionprofile',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9-\/+_.=]+$/)
          .min(3)
          .max(1000)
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
    '/missionprofile',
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
        contactPostPassDurationSeconds: z
          .int()
          .min(0)
          .max(21600)
          .meta({
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          })
          .exactOptional(),
        contactPrePassDurationSeconds: z
          .int()
          .min(0)
          .max(21600)
          .meta({
            description:
              'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
          })
          .exactOptional(),
        dataflowEdges: z
          .array(DataflowEdgeSchema)
          .min(0)
          .max(500)
          .meta({
            description:
              'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          }),
        minimumViableContactDurationSeconds: z
          .int()
          .min(1)
          .max(21600)
          .meta({
            description:
              'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
          }),
        name: z
          .string()
          .regex(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .min(1)
          .max(256)
          .meta({ description: 'Name of a mission profile.' }),
        streamsKmsKey: z
          .object({
            kmsAliasArn: z
              .intersection(KeyAliasArnSchema, z.any().meta({ description: 'KMS Alias Arn.' }))
              .exactOptional(),
            kmsKeyArn: z
              .intersection(KeyArnSchema, z.any().meta({ description: 'KMS Key Arn.' }))
              .exactOptional(),
          })
          .meta({ description: 'AWS Key Management Service (KMS) Key.' })
          .exactOptional(),
        streamsKmsRole: z
          .string()
          .meta({ description: 'Role to use for encrypting streams with KMS key.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Tags assigned to a mission profile.' })
          .exactOptional(),
        trackingConfigArn: z
          .string()
          .meta({ description: 'ARN of a tracking <code>Config</code>.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/missionprofile/:missionProfileId',
    sValidator(
      'param',
      z.object({
        missionProfileId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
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
  .put(
    '/missionprofile/:missionProfileId',
    sValidator(
      'param',
      z.object({
        missionProfileId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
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
        contactPostPassDurationSeconds: z
          .int()
          .min(0)
          .max(21600)
          .meta({
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          })
          .exactOptional(),
        contactPrePassDurationSeconds: z
          .int()
          .min(0)
          .max(21600)
          .meta({
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          })
          .exactOptional(),
        dataflowEdges: z
          .array(DataflowEdgeSchema)
          .min(0)
          .max(500)
          .meta({
            description:
              'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          })
          .exactOptional(),
        minimumViableContactDurationSeconds: z
          .int()
          .min(1)
          .max(21600)
          .meta({
            description:
              'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
          })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .min(1)
          .max(256)
          .meta({ description: 'Name of a mission profile.' })
          .exactOptional(),
        streamsKmsKey: z
          .object({
            kmsAliasArn: z
              .intersection(KeyAliasArnSchema, z.any().meta({ description: 'KMS Alias Arn.' }))
              .exactOptional(),
            kmsKeyArn: z
              .intersection(KeyArnSchema, z.any().meta({ description: 'KMS Key Arn.' }))
              .exactOptional(),
          })
          .meta({ description: 'AWS Key Management Service (KMS) Key.' })
          .exactOptional(),
        streamsKmsRole: z
          .string()
          .meta({ description: 'Role to use for encrypting streams with KMS key.' })
          .exactOptional(),
        trackingConfigArn: z
          .string()
          .meta({ description: 'ARN of a tracking <code>Config</code>.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/missionprofile/:missionProfileId',
    sValidator(
      'param',
      z.object({
        missionProfileId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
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
