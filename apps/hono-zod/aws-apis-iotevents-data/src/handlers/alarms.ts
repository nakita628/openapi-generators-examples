import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AcknowledgeAlarmActionRequestSchema,
  DisableAlarmActionRequestSchema,
  EnableAlarmActionRequestSchema,
  ResetAlarmActionRequestSchema,
  SnoozeAlarmActionRequestSchema,
} from '../components'

export const alarmsHandler = new Hono()
  .post(
    '/alarms/acknowledge',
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
        acknowledgeActionRequests: z
          .array(AcknowledgeAlarmActionRequestSchema)
          .min(1)
          .meta({
            description:
              'The list of acknowledge action requests. You can specify up to 10 requests per operation.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alarms/disable',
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
        disableActionRequests: z
          .array(DisableAlarmActionRequestSchema)
          .min(1)
          .meta({
            description:
              'The list of disable action requests. You can specify up to 10 requests per operation.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alarms/enable',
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
        enableActionRequests: z
          .array(EnableAlarmActionRequestSchema)
          .min(1)
          .meta({
            description:
              'The list of enable action requests. You can specify up to 10 requests per operation.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alarms/reset',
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
        resetActionRequests: z
          .array(ResetAlarmActionRequestSchema)
          .min(1)
          .meta({
            description:
              'The list of reset action requests. You can specify up to 10 requests per operation.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alarms/snooze',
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
        snoozeActionRequests: z
          .array(SnoozeAlarmActionRequestSchema)
          .min(1)
          .meta({
            description:
              'The list of snooze action requests. You can specify up to 10 requests per operation.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alarms/:alarmModelName/keyValues/',
    sValidator(
      'param',
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'query',
      z.object({
        keyValue: z
          .string()
          .regex(/^[a-zA-Z0-9\-_:]+$/)
          .min(1)
          .max(128)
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
  .get(
    '/alarms/:alarmModelName',
    sValidator(
      'param',
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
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
