import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TargetViolationIdsForDetectMitigationActionsSchema,
  SecurityProfileNameSchema,
  BehaviorNameSchema,
  MitigationActionNameSchema,
  TimestampSchema,
} from '../components'

export const detectHandler = new Hono()
  .put(
    '/detect/mitigationactions/tasks/:taskId/cancel',
    sValidator(
      'param',
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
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
  .get(
    '/detect/mitigationactions/tasks/:taskId',
    sValidator(
      'param',
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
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
    '/detect/mitigationactions/tasks/:taskId',
    sValidator(
      'param',
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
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
        target: z
          .object({
            violationIds: z
              .intersection(
                TargetViolationIdsForDetectMitigationActionsSchema,
                z.any().meta({ description: ' The unique identifiers of the violations. ' }),
              )
              .exactOptional(),
            securityProfileName: z
              .intersection(
                SecurityProfileNameSchema,
                z.any().meta({ description: ' The name of the security profile. ' }),
              )
              .exactOptional(),
            behaviorName: z
              .intersection(
                BehaviorNameSchema,
                z.any().meta({ description: ' The name of the behavior. ' }),
              )
              .exactOptional(),
          })
          .meta({ description: ' The target of a mitigation action task. ' }),
        actions: z
          .array(MitigationActionNameSchema)
          .min(1)
          .max(5)
          .meta({
            description: ' The actions to be performed when a device has unexpected behavior. ',
          }),
        violationEventOccurrenceRange: z
          .object({
            startTime: z
              .intersection(
                TimestampSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The start date and time of a time period in which violation events occurred. ',
                  }),
              )
              .exactOptional(),
            endTime: z
              .intersection(
                TimestampSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The end date and time of a time period in which violation events occurred. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: ' Specifies the time period of which violation events occurred between. ',
          })
          .exactOptional(),
        includeOnlyActiveViolations: z
          .boolean()
          .meta({ description: ' Specifies to list only active violations. ' })
          .exactOptional(),
        includeSuppressedAlerts: z
          .boolean()
          .meta({ description: ' Specifies to include suppressed alerts. ' })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              ' Each mitigation action task must have a unique client request token. If you try to create a new task with the same token as a task that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/detect/mitigationactions/executions',
    sValidator(
      'query',
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        violationId: z
          .string()
          .regex(/[a-zA-Z0-9\-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        thingName: z.string().min(1).max(128).exactOptional(),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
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
    '/detect/mitigationactions/tasks#startTime&endTime',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        startTime: z.iso.datetime({ offset: true }),
        endTime: z.iso.datetime({ offset: true }),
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
