import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  StringSchema,
  TagSchema,
  TagLimitExceededFaultSchema,
  InvalidTagFaultSchema,
  InvalidScheduleFaultSchema,
  SnapshotScheduleSchema,
  SnapshotScheduleAlreadyExistsFaultSchema,
  SnapshotScheduleQuotaExceededFaultSchema,
  ScheduleDefinitionTypeUnsupportedFaultSchema,
} from '../components'

export const actionCreateSnapshotScheduleHandler = new Hono()
  .get(
    '/#Action=CreateSnapshotSchedule',
    describeRoute({
      operationId: 'GET_CreateSnapshotSchedule',
      description:
        'Create a snapshot schedule that can be associated to a cluster and which overrides the default system backup schedule. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleSchema) } },
        },
        '480': {
          description: 'SnapshotScheduleAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'InvalidScheduleFault',
          content: { 'text/xml': { schema: resolver(InvalidScheduleFaultSchema) } },
        },
        '482': {
          description: 'SnapshotScheduleQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '484': {
          description: 'ScheduleDefinitionTypeUnsupportedFault',
          content: {
            'text/xml': { schema: resolver(ScheduleDefinitionTypeUnsupportedFaultSchema) },
          },
        },
        '485': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ScheduleDefinitions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        ScheduleIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ScheduleDescription: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        NextInvocations: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Action: v.literal('CreateSnapshotSchedule'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateSnapshotSchedule',
    describeRoute({
      operationId: 'POST_CreateSnapshotSchedule',
      description:
        'Create a snapshot schedule that can be associated to a cluster and which overrides the default system backup schedule. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleSchema) } },
        },
        '480': {
          description: 'SnapshotScheduleAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'InvalidScheduleFault',
          content: { 'text/xml': { schema: resolver(InvalidScheduleFaultSchema) } },
        },
        '482': {
          description: 'SnapshotScheduleQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '484': {
          description: 'ScheduleDefinitionTypeUnsupportedFault',
          content: {
            'text/xml': { schema: resolver(ScheduleDefinitionTypeUnsupportedFaultSchema) },
          },
        },
        '485': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateSnapshotSchedule'), Version: v.literal('2012-12-01') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
