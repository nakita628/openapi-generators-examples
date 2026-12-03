import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        account_id: v.pipe(v.string(), v.codePoints(8)),
        status: v.string(),
        date_from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        date_to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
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
      v.union([
        v.intersect([SMSSchema, v.object({ product: v.literal('SMS') })]),
        v.intersect([VOICECALLSchema, v.object({ product: v.literal('VOICE-CALL') })]),
        v.intersect([INAPPVOICESchema, v.object({ product: v.literal('IN-APP-VOICE') })]),
        v.intersect([WEBSOCKETCALLSchema, v.object({ product: v.literal('WEBSOCKET-CALL') })]),
        v.intersect([VERIFYAPISchema, v.object({ product: v.literal('VERIFY-API') })]),
        v.intersect([NUMBERINSIGHTSchema, v.object({ product: v.literal('NUMBER-INSIGHT') })]),
        v.intersect([MESSAGESSchema, v.object({ product: v.literal('MESSAGES') })]),
        v.intersect([CONVERSATIONSSchema, v.object({ product: v.literal('CONVERSATIONS') })]),
        v.intersect([ASRSchema, v.object({ product: v.literal('ASR') })]),
      ]),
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
                v.partial(
                  v.object({
                    detail: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['User not authorized to query the requested data'] }),
                    ),
                    instance: InstanceSchema,
                    title: v.pipe(v.string(), v.metadata({ examples: ['Forbidden'] })),
                  }),
                ),
              ),
            },
          },
          description: 'Unprocessable entity',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.pipe(
                    v.partial(
                      v.object({
                        instance: InstanceSchema,
                        invalid_parameters: v.array(
                          v.partial(
                            v.object({
                              name: v.pipe(v.string(), v.metadata({ examples: ['date_end'] })),
                              reason: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['Missing required parameter'] }),
                              ),
                            }),
                          ),
                        ),
                        title: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Unprocessable entity'] }),
                        ),
                      }),
                    ),
                    v.description('Missing parameter'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        instance: InstanceSchema,
                        invalid_parameters: v.array(
                          v.partial(
                            v.object({
                              name: v.pipe(v.string(), v.metadata({ examples: ['product'] })),
                              reason: v.pipe(
                                v.string(),
                                v.metadata({
                                  examples: [
                                    'Could not resolve product name. Please use one of the following values [IN-APP-VOICE, MESSAGES, NUMBER-INSIGHT, SMS, VERIFY-API, VERIFY-SDK, VOICE-CALL, WEBSOCKET-CALL, ASR]',
                                  ],
                                }),
                              ),
                            }),
                          ),
                        ),
                        title: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Unprocessable entity'] }),
                        ),
                      }),
                    ),
                    v.description('Invalid Product'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        detail: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: [
                              'When using message_id, the following parameters are not supported: [date_start, date_end]',
                            ],
                          }),
                        ),
                        instance: InstanceSchema,
                        title: v.pipe(v.string(), v.metadata({ examples: ['Invalid filter'] })),
                        type: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: [
                              'https://developer.nexmo.com/api-errors/reports#invalid-filter',
                            ],
                          }),
                        ),
                      }),
                    ),
                    v.description('Invalid filter'),
                  ),
                ]),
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
      v.object({
        account_id: v.pipe(v.string(), v.codePoints(8)),
        product: v.picklist([
          'SMS',
          'VOICE-CALL',
          'VOICE-FAILED',
          'IN-APP-VOICE',
          'WEBSOCKET-CALL',
          'VERIFY-API',
          'NUMBER-INSIGHT',
          'MESSAGES',
          'ASR',
          'CONVERSATIONS',
          'REPORTS-USAGE',
        ]),
        direction: v.optional(v.picklist(['inbound', 'outbound'])),
        id: v.optional(v.string()),
        date_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        date_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        include_message: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            v.union([v.literal(true), v.literal(false)]),
          ),
          'false',
        ),
        show_concatenated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            v.union([v.literal(true), v.literal(false)]),
          ),
          'false',
        ),
        status: v.optional(
          v.picklist([
            'delivered',
            'expired',
            'failed',
            'rejected',
            'accepted',
            'buffered',
            'unknown',
            'deleted',
          ]),
        ),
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
    validator(
      'param',
      v.object({
        report_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        report_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
