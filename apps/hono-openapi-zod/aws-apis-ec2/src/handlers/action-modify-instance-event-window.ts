import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModifyInstanceEventWindowResultSchema, WeekDaySchema } from '../components'

export const actionModifyInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=ModifyInstanceEventWindow',
    describeRoute({
      operationId: 'GET_ModifyInstanceEventWindow',
      description:
        '<p>Modifies the specified event window.</p> <p>You can define either a set of time ranges or a cron expression when modifying the event window, but not both.</p> <p>To modify the targets associated with the event window, use the <a>AssociateInstanceEventWindow</a> and <a>DisassociateInstanceEventWindow</a> API.</p> <p>If Amazon Web Services has already scheduled an event, modifying an event window won\'t change the time of the scheduled event.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyInstanceEventWindowResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        Name: z.string().exactOptional(),
        InstanceEventWindowId: z.string(),
        TimeRange: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  StartWeekDay: z
                    .intersection(
                      WeekDaySchema,
                      z.any().meta({ description: 'The day on which the time range begins.' }),
                    )
                    .exactOptional(),
                  StartHour: z
                    .intersection(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0).max(23),
                      ),
                      z.any().meta({ description: 'The hour when the time range begins.' }),
                    )
                    .exactOptional(),
                  EndWeekDay: z
                    .intersection(
                      WeekDaySchema,
                      z.any().meta({ description: 'The day on which the time range ends.' }),
                    )
                    .exactOptional(),
                  EndHour: z
                    .intersection(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0).max(23),
                      ),
                      z.any().meta({ description: 'The hour when the time range ends.' }),
                    )
                    .exactOptional(),
                })
                .meta({
                  description:
                    'The start day and time and the end day and time of the time range, in UTC.',
                }),
            ),
          )
          .exactOptional(),
        CronExpression: z.string().exactOptional(),
        Action: z.literal('ModifyInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
    '/#Action=ModifyInstanceEventWindow',
    describeRoute({
      operationId: 'POST_ModifyInstanceEventWindow',
      description:
        '<p>Modifies the specified event window.</p> <p>You can define either a set of time ranges or a cron expression when modifying the event window, but not both.</p> <p>To modify the targets associated with the event window, use the <a>AssociateInstanceEventWindow</a> and <a>DisassociateInstanceEventWindow</a> API.</p> <p>If Amazon Web Services has already scheduled an event, modifying an event window won\'t change the time of the scheduled event.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyInstanceEventWindowResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
