import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BatchAcknowledgeAlarmResponseSchema,
  AcknowledgeAlarmActionRequestSchema,
  InvalidRequestExceptionSchema,
  InternalFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  BatchDisableAlarmResponseSchema,
  DisableAlarmActionRequestSchema,
  BatchEnableAlarmResponseSchema,
  EnableAlarmActionRequestSchema,
  BatchResetAlarmResponseSchema,
  ResetAlarmActionRequestSchema,
  BatchSnoozeAlarmResponseSchema,
  SnoozeAlarmActionRequestSchema,
  DescribeAlarmResponseSchema,
  ResourceNotFoundExceptionSchema,
  ListAlarmsResponseSchema,
} from '../components'

export const alarmsHandler = new Hono()
  .post(
    '/alarms/acknowledge',
    describeRoute({
      operationId: 'BatchAcknowledgeAlarm',
      description:
        'Acknowledges one or more alarms. The alarms change to the <code>ACKNOWLEDGED</code> state after you acknowledge them.',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(BatchAcknowledgeAlarmResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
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
    validator(
      'json',
      type({
        acknowledgeActionRequests: type(type(AcknowledgeAlarmActionRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of acknowledge action requests. You can specify up to 10 requests per operation.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alarms/disable',
    describeRoute({
      operationId: 'BatchDisableAlarm',
      description:
        'Disables one or more alarms. The alarms change to the <code>DISABLED</code> state after you disable them.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BatchDisableAlarmResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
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
    validator(
      'json',
      type({
        disableActionRequests: type(type(DisableAlarmActionRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of disable action requests. You can specify up to 10 requests per operation.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alarms/enable',
    describeRoute({
      operationId: 'BatchEnableAlarm',
      description:
        'Enables one or more alarms. The alarms change to the <code>NORMAL</code> state after you enable them.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BatchEnableAlarmResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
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
    validator(
      'json',
      type({
        enableActionRequests: type(type(EnableAlarmActionRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of enable action requests. You can specify up to 10 requests per operation.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alarms/reset',
    describeRoute({
      operationId: 'BatchResetAlarm',
      description:
        'Resets one or more alarms. The alarms return to the <code>NORMAL</code> state after you reset them.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BatchResetAlarmResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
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
    validator(
      'json',
      type({
        resetActionRequests: type(type(ResetAlarmActionRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of reset action requests. You can specify up to 10 requests per operation.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alarms/snooze',
    describeRoute({
      operationId: 'BatchSnoozeAlarm',
      description:
        'Changes one or more alarms to the snooze mode. The alarms change to the <code>SNOOZE_DISABLED</code> state after you set them to the snooze mode.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BatchSnoozeAlarmResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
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
    validator(
      'json',
      type({
        snoozeActionRequests: type(type(SnoozeAlarmActionRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of snooze action requests. You can specify up to 10 requests per operation.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alarms/:alarmModelName/keyValues/',
    describeRoute({
      operationId: 'DescribeAlarm',
      description: 'Retrieves information about an alarm.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeAlarmResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'keyValue?': type('string')
          .and(/^[a-zA-Z0-9\-_:]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
  .get(
    '/alarms/:alarmModelName',
    describeRoute({
      operationId: 'ListAlarms',
      description:
        'Lists one or more alarms. The operation returns only the metadata associated with each alarm.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListAlarmsResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'nextToken?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
