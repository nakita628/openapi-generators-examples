import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceContentionFaultSchema,
  XmlStringMaxLen255Schema,
  BatchPutScheduledUpdateGroupActionAnswerSchema,
  AlreadyExistsFaultSchema,
  LimitExceededFaultSchema,
  TimestampTypeSchema,
} from '../components'

export const actionBatchPutScheduledUpdateGroupActionHandler = new Hono()
  .get(
    '/#Action=BatchPutScheduledUpdateGroupAction',
    describeRoute({
      operationId: 'GET_BatchPutScheduledUpdateGroupAction',
      description:
        'Creates or updates one or more scheduled scaling actions for an Auto Scaling group.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(BatchPutScheduledUpdateGroupActionAnswerSchema) },
          },
        },
        '480': {
          description: 'AlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(AlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '482': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ScheduledUpdateGroupActions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                ScheduledActionName: v.intersect([
                  XmlStringMaxLen255Schema,
                  v.pipe(v.any(), v.description('The name of the scaling action.')),
                ]),
                StartTime: v.optional(
                  v.intersect([
                    TimestampTypeSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        '<p>The date and time for the action to start, in YYYY-MM-DDThh:mm:ssZ format in UTC/GMT only and in quotes (for example, <code>"2019-06-01T00:00:00Z"</code>).</p> <p>If you specify <code>Recurrence</code> and <code>StartTime</code>, Amazon EC2 Auto Scaling performs the action at this time, and then performs the action based on the specified recurrence.</p> <p>If you try to schedule the action in the past, Amazon EC2 Auto Scaling returns an error message.</p>',
                      ),
                    ),
                  ]),
                ),
                EndTime: v.optional(
                  v.intersect([
                    TimestampTypeSchema,
                    v.pipe(
                      v.any(),
                      v.description('The date and time for the recurring schedule to end, in UTC.'),
                    ),
                  ]),
                ),
                Recurrence: v.optional(
                  v.intersect([
                    XmlStringMaxLen255Schema,
                    v.pipe(
                      v.any(),
                      v.description(
                        '<p>The recurring schedule for the action, in Unix cron syntax format. This format consists of five fields separated by white spaces: [Minute] [Hour] [Day_of_Month] [Month_of_Year] [Day_of_Week]. The value must be in quotes (for example, <code>"30 0 1 1,6,12 *"</code>). For more information about this format, see <a href="http://crontab.org">Crontab</a>.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p> <p>Cron expressions use Universal Coordinated Time (UTC) by default.</p>',
                      ),
                    ),
                  ]),
                ),
                MinSize: v.optional(
                  v.intersect([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.pipe(v.any(), v.description('The minimum size of the Auto Scaling group.')),
                  ]),
                ),
                MaxSize: v.optional(
                  v.intersect([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.pipe(v.any(), v.description('The maximum size of the Auto Scaling group.')),
                  ]),
                ),
                DesiredCapacity: v.optional(
                  v.intersect([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.pipe(
                      v.any(),
                      v.description(
                        'The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain.',
                      ),
                    ),
                  ]),
                ),
                TimeZone: v.optional(
                  v.intersect([
                    XmlStringMaxLen255Schema,
                    v.pipe(
                      v.any(),
                      v.description(
                        '<p>Specifies the time zone for a cron expression. If a time zone is not provided, UTC is used by default. </p> <p>Valid values are the canonical names of the IANA time zones, derived from the IANA Time Zone Database (such as <code>Etc/GMT+9</code> or <code>Pacific/Tahiti</code>). For more information, see <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">https://en.wikipedia.org/wiki/List_of_tz_database_time_zones</a>.</p>',
                      ),
                    ),
                  ]),
                ),
              }),
              v.description(
                'Describes information used for one or more scheduled scaling action updates in a <a>BatchPutScheduledUpdateGroupAction</a> operation.',
              ),
            ),
          ),
        ),
        Action: v.literal('BatchPutScheduledUpdateGroupAction'),
        Version: v.literal('2011-01-01'),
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
    '/#Action=BatchPutScheduledUpdateGroupAction',
    describeRoute({
      operationId: 'POST_BatchPutScheduledUpdateGroupAction',
      description:
        'Creates or updates one or more scheduled scaling actions for an Auto Scaling group.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(BatchPutScheduledUpdateGroupActionAnswerSchema) },
          },
        },
        '480': {
          description: 'AlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(AlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '482': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('BatchPutScheduledUpdateGroupAction'),
        Version: v.literal('2011-01-01'),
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
