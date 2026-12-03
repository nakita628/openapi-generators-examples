import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        account_id: z.string().length(8),
        status: z.string(),
        date_from: z.iso.date().exactOptional(),
        date_to: z.iso.date().exactOptional(),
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
      z.xor([
        z.intersection(SMSSchema, z.object({ product: z.literal('SMS') })),
        z.intersection(VOICECALLSchema, z.object({ product: z.literal('VOICE-CALL') })),
        z.intersection(INAPPVOICESchema, z.object({ product: z.literal('IN-APP-VOICE') })),
        z.intersection(WEBSOCKETCALLSchema, z.object({ product: z.literal('WEBSOCKET-CALL') })),
        z.intersection(VERIFYAPISchema, z.object({ product: z.literal('VERIFY-API') })),
        z.intersection(NUMBERINSIGHTSchema, z.object({ product: z.literal('NUMBER-INSIGHT') })),
        z.intersection(MESSAGESSchema, z.object({ product: z.literal('MESSAGES') })),
        z.intersection(CONVERSATIONSSchema, z.object({ product: z.literal('CONVERSATIONS') })),
        z.intersection(ASRSchema, z.object({ product: z.literal('ASR') })),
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
                z.object({
                  detail: z
                    .string()
                    .meta({ examples: ['User not authorized to query the requested data'] })
                    .exactOptional(),
                  instance: InstanceSchema.exactOptional(),
                  title: z
                    .string()
                    .meta({ examples: ['Forbidden'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Unprocessable entity',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z
                    .object({
                      instance: InstanceSchema.exactOptional(),
                      invalid_parameters: z
                        .array(
                          z.object({
                            name: z
                              .string()
                              .meta({ examples: ['date_end'] })
                              .exactOptional(),
                            reason: z
                              .string()
                              .meta({ examples: ['Missing required parameter'] })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      title: z
                        .string()
                        .meta({ examples: ['Unprocessable entity'] })
                        .exactOptional(),
                    })
                    .meta({ description: 'Missing parameter' }),
                  z
                    .object({
                      instance: InstanceSchema.exactOptional(),
                      invalid_parameters: z
                        .array(
                          z.object({
                            name: z
                              .string()
                              .meta({ examples: ['product'] })
                              .exactOptional(),
                            reason: z
                              .string()
                              .meta({
                                examples: [
                                  'Could not resolve product name. Please use one of the following values [IN-APP-VOICE, MESSAGES, NUMBER-INSIGHT, SMS, VERIFY-API, VERIFY-SDK, VOICE-CALL, WEBSOCKET-CALL, ASR]',
                                ],
                              })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      title: z
                        .string()
                        .meta({ examples: ['Unprocessable entity'] })
                        .exactOptional(),
                    })
                    .meta({ description: 'Invalid Product' }),
                  z
                    .object({
                      detail: z
                        .string()
                        .meta({
                          examples: [
                            'When using message_id, the following parameters are not supported: [date_start, date_end]',
                          ],
                        })
                        .exactOptional(),
                      instance: InstanceSchema.exactOptional(),
                      title: z
                        .string()
                        .meta({ examples: ['Invalid filter'] })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          examples: [
                            'https://developer.nexmo.com/api-errors/reports#invalid-filter',
                          ],
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Invalid filter' }),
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
      z.object({
        account_id: z.string().length(8),
        product: z.enum([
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
        direction: z.enum(['inbound', 'outbound']).exactOptional(),
        id: z.string().exactOptional(),
        date_start: z.iso.date().exactOptional(),
        date_end: z.iso.date().exactOptional(),
        include_message: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .default(false)
          .exactOptional(),
        show_concatenated: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .default(false)
          .exactOptional(),
        status: z
          .enum([
            'delivered',
            'expired',
            'failed',
            'rejected',
            'accepted',
            'buffered',
            'unknown',
            'deleted',
          ])
          .exactOptional(),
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
      z.object({
        report_id: z.string().meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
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
      z.object({
        report_id: z.string().meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
