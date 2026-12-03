import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagValueSchema } from '../components'

export const createRobotHandler = new Hono().post(
  '/createRobot',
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
      name: z
        .string()
        .regex(/[a-zA-Z0-9_\-]*/)
        .min(1)
        .max(255)
        .meta({ description: 'The name for the robot.' }),
      architecture: z
        .enum(['X86_64', 'ARM64', 'ARMHF'])
        .meta({ description: 'The target architecture of the robot.' }),
      greengrassGroupId: z
        .string()
        .regex(/.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The Greengrass group id.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the robot.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
