import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagValueSchema, AgentStatusTypeSchema } from '../components'

export const agentStatusHandler = new Hono()
  .get(
    '/agent-status/:InstanceId',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        AgentStatusTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AgentStatusTypeSchema).max(3),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/agent-status/:InstanceId',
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
        Name: z.string().min(1).max(127).meta({ description: 'The name of the status.' }),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The description of the status.' })
          .exactOptional(),
        State: z.enum(['ENABLED', 'DISABLED']).meta({ description: 'The state of the status.' }),
        DisplayOrder: z
          .int()
          .min(1)
          .max(50)
          .meta({ description: 'The display order of the status.' })
          .exactOptional(),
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
    '/agent-status/:InstanceId/:AgentStatusId',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), AgentStatusId: z.string() }),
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
    '/agent-status/:InstanceId/:AgentStatusId',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), AgentStatusId: z.string() }),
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
          .meta({ description: 'The name of the agent status.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(250)
          .meta({ description: 'The description of the agent status.' })
          .exactOptional(),
        State: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({ description: 'The state of the agent status.' })
          .exactOptional(),
        DisplayOrder: z
          .int()
          .min(1)
          .max(50)
          .meta({ description: 'The display order of the agent status.' })
          .exactOptional(),
        ResetOrderNumber: z
          .boolean()
          .meta({ description: 'A number indicating the reset order of the agent status.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
