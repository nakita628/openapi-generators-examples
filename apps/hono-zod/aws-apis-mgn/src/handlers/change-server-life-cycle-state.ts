import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ChangeServerLifeCycleStateSourceServerLifecycleStateSchema } from '../components'

export const changeServerLifeCycleStateHandler = new Hono().post(
  '/ChangeServerLifeCycleState',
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
      lifeCycle: z
        .object({
          state: z
            .intersection(
              ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
              z
                .any()
                .meta({
                  description: 'The request to change the source server migration lifecycle state.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'The request to change the source server migration lifecycle state.',
        }),
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({
          description:
            'The request to change the source server migration lifecycle state by source server ID.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
