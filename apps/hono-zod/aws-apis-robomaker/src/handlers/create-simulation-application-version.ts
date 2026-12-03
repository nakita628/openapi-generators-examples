import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { S3EtagSchema } from '../components'

export const createSimulationApplicationVersionHandler = new Hono().post(
  '/createSimulationApplicationVersion',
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
      application: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The application information for the simulation application.' }),
      currentRevisionId: z
        .string()
        .regex(/[a-zA-Z0-9_.\-]*/)
        .min(1)
        .max(40)
        .meta({
          description:
            'The current revision id for the simulation application. If you provide a value and it matches the latest revision ID, a new version will be created.',
        })
        .exactOptional(),
      s3Etags: z
        .array(S3EtagSchema)
        .meta({
          description:
            'The Amazon S3 eTag identifier for the zip file bundle that you use to create the simulation application.',
        })
        .exactOptional(),
      imageDigest: z
        .string()
        .regex(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/)
        .min(0)
        .max(72)
        .meta({
          description:
            'The SHA256 digest used to identify the Docker image URI used to created the simulation application.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
