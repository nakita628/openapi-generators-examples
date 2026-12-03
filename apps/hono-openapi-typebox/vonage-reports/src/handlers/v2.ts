import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.String({ minLength: 8, maxLength: 8 }),
          status: Type.String(),
          date_from: Type.Optional(Type.String({ format: 'date' })),
          date_to: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Union([
          Type.Intersect([SMSSchema, Type.Object({ product: Type.Literal('SMS') })]),
          Type.Intersect([VOICECALLSchema, Type.Object({ product: Type.Literal('VOICE-CALL') })]),
          Type.Intersect([
            INAPPVOICESchema,
            Type.Object({ product: Type.Literal('IN-APP-VOICE') }),
          ]),
          Type.Intersect([
            WEBSOCKETCALLSchema,
            Type.Object({ product: Type.Literal('WEBSOCKET-CALL') }),
          ]),
          Type.Intersect([VERIFYAPISchema, Type.Object({ product: Type.Literal('VERIFY-API') })]),
          Type.Intersect([
            NUMBERINSIGHTSchema,
            Type.Object({ product: Type.Literal('NUMBER-INSIGHT') }),
          ]),
          Type.Intersect([MESSAGESSchema, Type.Object({ product: Type.Literal('MESSAGES') })]),
          Type.Intersect([
            CONVERSATIONSSchema,
            Type.Object({ product: Type.Literal('CONVERSATIONS') }),
          ]),
          Type.Intersect([ASRSchema, Type.Object({ product: Type.Literal('ASR') })]),
        ]),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    detail: Type.Optional(
                      Type.String({
                        examples: ['User not authorized to query the requested data'],
                      }),
                    ),
                    instance: Type.Optional(InstanceSchema),
                    title: Type.Optional(Type.String({ examples: ['Forbidden'] })),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object(
                      {
                        instance: Type.Optional(InstanceSchema),
                        invalid_parameters: Type.Optional(
                          Type.Array(
                            Type.Object({
                              name: Type.Optional(Type.String({ examples: ['date_end'] })),
                              reason: Type.Optional(
                                Type.String({ examples: ['Missing required parameter'] }),
                              ),
                            }),
                          ),
                        ),
                        title: Type.Optional(Type.String({ examples: ['Unprocessable entity'] })),
                      },
                      { description: 'Missing parameter' },
                    ),
                    Type.Object(
                      {
                        instance: Type.Optional(InstanceSchema),
                        invalid_parameters: Type.Optional(
                          Type.Array(
                            Type.Object({
                              name: Type.Optional(Type.String({ examples: ['product'] })),
                              reason: Type.Optional(
                                Type.String({
                                  examples: [
                                    'Could not resolve product name. Please use one of the following values [IN-APP-VOICE, MESSAGES, NUMBER-INSIGHT, SMS, VERIFY-API, VERIFY-SDK, VOICE-CALL, WEBSOCKET-CALL, ASR]',
                                  ],
                                }),
                              ),
                            }),
                          ),
                        ),
                        title: Type.Optional(Type.String({ examples: ['Unprocessable entity'] })),
                      },
                      { description: 'Invalid Product' },
                    ),
                    Type.Object(
                      {
                        detail: Type.Optional(
                          Type.String({
                            examples: [
                              'When using message_id, the following parameters are not supported: [date_start, date_end]',
                            ],
                          }),
                        ),
                        instance: Type.Optional(InstanceSchema),
                        title: Type.Optional(Type.String({ examples: ['Invalid filter'] })),
                        type: Type.Optional(
                          Type.String({
                            examples: [
                              'https://developer.nexmo.com/api-errors/reports#invalid-filter',
                            ],
                          }),
                        ),
                      },
                      { description: 'Invalid filter' },
                    ),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.String({ minLength: 8, maxLength: 8 }),
          product: Type.Union([
            Type.Literal('SMS'),
            Type.Literal('VOICE-CALL'),
            Type.Literal('VOICE-FAILED'),
            Type.Literal('IN-APP-VOICE'),
            Type.Literal('WEBSOCKET-CALL'),
            Type.Literal('VERIFY-API'),
            Type.Literal('NUMBER-INSIGHT'),
            Type.Literal('MESSAGES'),
            Type.Literal('ASR'),
            Type.Literal('CONVERSATIONS'),
            Type.Literal('REPORTS-USAGE'),
          ]),
          direction: Type.Optional(Type.Union([Type.Literal('inbound'), Type.Literal('outbound')])),
          id: Type.Optional(Type.String()),
          date_start: Type.Optional(Type.String({ format: 'date' })),
          date_end: Type.Optional(Type.String({ format: 'date' })),
          include_message: Type.Optional(
            Type.Union([Type.Literal(true), Type.Literal(false)], { default: false }),
          ),
          show_concatenated: Type.Optional(
            Type.Union([Type.Literal(true), Type.Literal(false)], { default: false }),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('delivered'),
              Type.Literal('expired'),
              Type.Literal('failed'),
              Type.Literal('rejected'),
              Type.Literal('accepted'),
              Type.Literal('buffered'),
              Type.Literal('unknown'),
              Type.Literal('deleted'),
            ]),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          report_id: Type.String({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          report_id: Type.String({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
