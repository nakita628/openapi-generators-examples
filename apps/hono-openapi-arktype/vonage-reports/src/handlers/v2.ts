import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ASRSchema,
  CONVERSATIONSSchema,
  INAPPVOICESchema,
  MESSAGESSchema,
  NUMBERINSIGHTSchema,
  SMSSchema,
  VERIFYAPISchema,
  VOICECALLSchema,
  WEBSOCKETCALLSchema,
  InstanceSchema,
  _401Response,
  _403Response,
  _404Response,
  _409Response,
  _422Response,
  _400JsonResponse,
  _400ParamsResponse,
  JsonRecordResponseResponse,
  ListReportResponseResponse,
  ReportResponsesResponse,
  ReportResponsesCreateReportResponse,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/reports',
    describeRoute({
      description: 'List reports created by the specified account based on filtered provided.',
      operationId: 'list-reports',
      responses: {
        '200': ListReportResponseResponse,
        '400': _400ParamsResponse,
        '401': _401Response,
      },
      security: [{ basicAuth: [] }],
      summary: 'List reports',
    }),
    validator(
      'query',
      type({
        account_id: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        status: 'string',
        'date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/reports',
    describeRoute({
      description: 'Request a report on your account activity',
      operationId: 'create-async-report',
      responses: {
        '200': ReportResponsesCreateReportResponse,
        '400': _400JsonResponse,
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
      },
      security: [{ basicAuth: [] }],
      summary: 'Create an asynchronous report',
    }),
    validator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(SMSSchema).and({ product: "'SMS'" })).or(
                      type(VOICECALLSchema).and({ product: "'VOICE-CALL'" }),
                    ),
                  ).or(type(INAPPVOICESchema).and({ product: "'IN-APP-VOICE'" })),
                ).or(type(WEBSOCKETCALLSchema).and({ product: "'WEBSOCKET-CALL'" })),
              ).or(type(VERIFYAPISchema).and({ product: "'VERIFY-API'" })),
            ).or(type(NUMBERINSIGHTSchema).and({ product: "'NUMBER-INSIGHT'" })),
          ).or(type(MESSAGESSchema).and({ product: "'MESSAGES'" })),
        ).or(type(CONVERSATIONSSchema).and({ product: "'CONVERSATIONS'" })),
      ).or(type(ASRSchema).and({ product: "'ASR'" })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reports/records',
    describeRoute({
      description: 'Fetch usage data synchronously',
      operationId: 'get-records',
      responses: {
        '200': JsonRecordResponseResponse,
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'detail?': 'string', 'instance?': InstanceSchema, 'title?': 'string' }),
              ),
            },
          },
          description: 'Unprocessable entity',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
                    type({
                      'instance?': InstanceSchema,
                      'invalid_parameters?': type(
                        type({ 'name?': 'string', 'reason?': 'string' }),
                      ).array(),
                      'title?': 'string',
                    }).describe('Missing parameter'),
                  ).or(
                    type({
                      'instance?': InstanceSchema,
                      'invalid_parameters?': type(
                        type({ 'name?': 'string', 'reason?': 'string' }),
                      ).array(),
                      'title?': 'string',
                    }).describe('Invalid Product'),
                  ),
                ).or(
                  type({
                    'detail?': 'string',
                    'instance?': InstanceSchema,
                    'title?': 'string',
                    'type?': 'string',
                  }).describe('Invalid filter'),
                ),
              ),
            },
          },
          description: 'Unprocessable entity',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Load records synchronously',
    }),
    validator(
      'query',
      type({
        account_id: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        product:
          "'SMS' | 'VOICE-CALL' | 'VOICE-FAILED' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'ASR' | 'CONVERSATIONS' | 'REPORTS-USAGE'",
        'direction?': "'inbound' | 'outbound'",
        'id?': 'string',
        'date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'include_message?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
        'show_concatenated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
        'status?':
          "'delivered' | 'expired' | 'failed' | 'rejected' | 'accepted' | 'buffered' | 'unknown' | 'deleted'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reports/:report_id',
    describeRoute({
      description: 'Retrieve status and metadata about a requested report.',
      operationId: 'get-report',
      responses: { '200': ReportResponsesResponse, '401': _401Response, '404': _404Response },
      security: [{ basicAuth: [] }],
      summary: 'Get status of report',
    }),
    validator('param', type({ report_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/reports/:report_id',
    describeRoute({
      description: 'Cancel the execution of a pending or processing report.',
      operationId: 'cancel-report',
      responses: {
        '200': ReportResponsesResponse,
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
      },
      security: [{ basicAuth: [] }],
      summary: 'Cancel the execution of a report',
    }),
    validator('param', type({ report_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
