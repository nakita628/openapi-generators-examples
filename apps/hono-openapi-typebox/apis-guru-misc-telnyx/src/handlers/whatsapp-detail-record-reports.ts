import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  WhatsAppDetailReportResponseSchema,
  WhatsAppGetAllDetailReportResponseSchema,
  WhatsAppReportsReqSchema,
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

export const whatsappDetailRecordReportsHandler = new Hono()
  .get(
    '/whatsapp_detail_record_reports',
    describeRoute({
      description:
        'Fetch all previous requests for WhatsApp detail reports. WhatsApp detail reports are reports for pulling all WhatsApp records. ',
      operationId: 'getRequests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WhatsAppGetAllDetailReportResponseSchema)),
            },
          },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['WhatsApp Detail Reports'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whatsapp_detail_record_reports',
    describeRoute({
      description:
        'Submit a request for new WhatsApp detail report. WhatsApp detail report pulls all raw WhatsApp data according to defined filters.',
      operationId: 'submitRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WhatsAppDetailReportResponseSchema)),
            },
          },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['WhatsApp Detail Reports'],
    }),
    validator('json', toStandardSchemaV1(WhatsAppReportsReqSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsapp_detail_record_reports/:id',
    describeRoute({
      description: 'Fetch single whatsapp detail report by id.',
      operationId: 'getRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WhatsAppDetailReportResponseSchema)),
            },
          },
          description: 'Successful',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Resource not found',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['WhatsApp Detail Reports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whatsapp_detail_record_reports/:id',
    describeRoute({
      description: 'Delete generated WhatsApp detail report by id',
      operationId: 'deleteRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WhatsAppDetailReportResponseSchema)),
            },
          },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['WhatsApp Detail Reports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
