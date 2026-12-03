import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'ScheduleDefinitions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'ScheduleIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ScheduleDescription?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'NextInvocations?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: "'CreateSnapshotSchedule'",
        Version: "'2012-12-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
    validator('query', type({ Action: "'CreateSnapshotSchedule'", Version: "'2012-12-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
