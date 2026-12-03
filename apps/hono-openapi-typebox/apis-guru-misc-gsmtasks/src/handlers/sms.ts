import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmailStateEnumSchema,
  PaginatedSMSListSchema,
  PatchedSMSSchema,
  SMSSchema,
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

export const smsHandler = new Hono()
  .get(
    '/sms/',
    describeRoute({
      operationId: 'sms_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedSMSListSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedSMSListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['sms'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(Type.String()),
          alphanumeric_sender_id: Type.Optional(Type.String()),
          alphanumeric_sender_id__icontains: Type.Optional(Type.String()),
          created_at__date: Type.Optional(Type.String({ format: 'date' })),
          created_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          created_at__gt: Type.Optional(Type.String()),
          created_at__gt_or_isnull: Type.Optional(Type.String()),
          created_at__gte: Type.Optional(Type.String()),
          created_at__gte_or_isnull: Type.Optional(Type.String()),
          created_at__lt: Type.Optional(Type.String()),
          created_at__lt_or_isnull: Type.Optional(Type.String()),
          created_at__lte: Type.Optional(Type.String()),
          created_at__lte_or_isnull: Type.Optional(Type.String()),
          cursor: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          failed_at__date: Type.Optional(Type.String({ format: 'date' })),
          failed_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          failed_at__gt: Type.Optional(Type.String()),
          failed_at__gt_or_isnull: Type.Optional(Type.String()),
          failed_at__gte: Type.Optional(Type.String()),
          failed_at__gte_or_isnull: Type.Optional(Type.String()),
          failed_at__lt: Type.Optional(Type.String()),
          failed_at__lt_or_isnull: Type.Optional(Type.String()),
          failed_at__lte: Type.Optional(Type.String()),
          failed_at__lte_or_isnull: Type.Optional(Type.String()),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
          id: Type.Optional(Type.String()),
          message: Type.Optional(Type.String()),
          message__icontains: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          phone: Type.Optional(Type.String()),
          phone__icontains: Type.Optional(Type.String()),
          price: Type.Optional(Type.String()),
          price__gt: Type.Optional(Type.String()),
          price__gte: Type.Optional(Type.String()),
          price__lt: Type.Optional(Type.String()),
          price__lte: Type.Optional(Type.String()),
          provider: Type.Optional(Type.Union([Type.Literal('twilio'), Type.Literal('smsapi')])),
          provider__in: Type.Optional(Type.String()),
          received_at__date: Type.Optional(Type.String({ format: 'date' })),
          received_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          received_at__gt: Type.Optional(Type.String()),
          received_at__gt_or_isnull: Type.Optional(Type.String()),
          received_at__gte: Type.Optional(Type.String()),
          received_at__gte_or_isnull: Type.Optional(Type.String()),
          received_at__lt: Type.Optional(Type.String()),
          received_at__lt_or_isnull: Type.Optional(Type.String()),
          received_at__lte: Type.Optional(Type.String()),
          received_at__lte_or_isnull: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
          segments_count: Type.Optional(Type.String()),
          segments_count__gt: Type.Optional(Type.String()),
          segments_count__gte: Type.Optional(Type.String()),
          segments_count__lt: Type.Optional(Type.String()),
          segments_count__lte: Type.Optional(Type.String()),
          sent_at__date: Type.Optional(Type.String({ format: 'date' })),
          sent_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          sent_at__gt: Type.Optional(Type.String()),
          sent_at__gt_or_isnull: Type.Optional(Type.String()),
          sent_at__gte: Type.Optional(Type.String()),
          sent_at__gte_or_isnull: Type.Optional(Type.String()),
          sent_at__lt: Type.Optional(Type.String()),
          sent_at__lt_or_isnull: Type.Optional(Type.String()),
          sent_at__lte: Type.Optional(Type.String()),
          sent_at__lte_or_isnull: Type.Optional(Type.String()),
          state: Type.Optional(
            Type.Union([
              Type.Literal('queued'),
              Type.Literal('over_quota'),
              Type.Literal('sent'),
              Type.Literal('failed'),
              Type.Literal('received'),
            ]),
          ),
          state__in: Type.Optional(Type.String()),
          updated_at__date: Type.Optional(Type.String({ format: 'date' })),
          updated_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          updated_at__gt: Type.Optional(Type.String()),
          updated_at__gt_or_isnull: Type.Optional(Type.String()),
          updated_at__gte: Type.Optional(Type.String()),
          updated_at__gte_or_isnull: Type.Optional(Type.String()),
          updated_at__lt: Type.Optional(Type.String()),
          updated_at__lt_or_isnull: Type.Optional(Type.String()),
          updated_at__lte: Type.Optional(Type.String()),
          updated_at__lte_or_isnull: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/',
    describeRoute({
      operationId: 'sms_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(toStandardSchemaV1(SMSSchema)) },
            'application/xlsx; version=2.4.13': { schema: resolver(toStandardSchemaV1(SMSSchema)) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['sms'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SMSSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account: Type.String({ format: 'uri' }),
          alphanumeric_sender_id: Type.Optional(Type.String({ maxLength: 20 })),
          created_at: Type.String({ format: 'date-time', readOnly: true }),
          error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          external_id: Type.Optional(Type.String({ maxLength: 34 })),
          failed_at: Type.String({ format: 'date-time', readOnly: true }),
          id: Type.String({ format: 'uuid', readOnly: true }),
          message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          notification: Type.String({ format: 'uri', readOnly: true }),
          phone: Type.String({ maxLength: 128 }),
          received_at: Type.String({ format: 'date-time', readOnly: true }),
          segments_count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sender: Type.String({ format: 'uri', readOnly: true }),
          sent_at: Type.String({ format: 'date-time', readOnly: true }),
          state: EmailStateEnumSchema,
          url: Type.String({ format: 'uri', readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/:id/',
    describeRoute({
      operationId: 'sms_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(toStandardSchemaV1(SMSSchema)) },
            'application/xlsx; version=2.4.13': { schema: resolver(toStandardSchemaV1(SMSSchema)) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['sms'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/:id/',
    describeRoute({
      operationId: 'sms_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(toStandardSchemaV1(SMSSchema)) },
            'application/xlsx; version=2.4.13': { schema: resolver(toStandardSchemaV1(SMSSchema)) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['sms'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SMSSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account: Type.String({ format: 'uri' }),
          alphanumeric_sender_id: Type.Optional(Type.String({ maxLength: 20 })),
          created_at: Type.String({ format: 'date-time', readOnly: true }),
          error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          external_id: Type.Optional(Type.String({ maxLength: 34 })),
          failed_at: Type.String({ format: 'date-time', readOnly: true }),
          id: Type.String({ format: 'uuid', readOnly: true }),
          message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          notification: Type.String({ format: 'uri', readOnly: true }),
          phone: Type.String({ maxLength: 128 }),
          received_at: Type.String({ format: 'date-time', readOnly: true }),
          segments_count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sender: Type.String({ format: 'uri', readOnly: true }),
          sent_at: Type.String({ format: 'date-time', readOnly: true }),
          state: EmailStateEnumSchema,
          url: Type.String({ format: 'uri', readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/:id/',
    describeRoute({
      operationId: 'sms_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['sms'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sms/:id/',
    describeRoute({
      operationId: 'sms_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(toStandardSchemaV1(SMSSchema)) },
            'application/xlsx; version=2.4.13': { schema: resolver(toStandardSchemaV1(SMSSchema)) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['sms'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedSMSSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(Type.String({ format: 'uri' })),
          alphanumeric_sender_id: Type.Optional(Type.String({ maxLength: 20 })),
          created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
          error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          external_id: Type.Optional(Type.String({ maxLength: 34 })),
          failed_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
          id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
          message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          notification: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
          phone: Type.Optional(Type.String({ maxLength: 128 })),
          received_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
          segments_count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sender: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
          sent_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
          state: Type.Optional(EmailStateEnumSchema),
          url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/:id/resend/',
    describeRoute({
      operationId: 'sms_resend_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(toStandardSchemaV1(SMSSchema)) },
            'application/xlsx; version=2.4.13': { schema: resolver(toStandardSchemaV1(SMSSchema)) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['sms'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SMSSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account: Type.String({ format: 'uri' }),
          alphanumeric_sender_id: Type.Optional(Type.String({ maxLength: 20 })),
          created_at: Type.String({ format: 'date-time', readOnly: true }),
          error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          external_id: Type.Optional(Type.String({ maxLength: 34 })),
          failed_at: Type.String({ format: 'date-time', readOnly: true }),
          id: Type.String({ format: 'uuid', readOnly: true }),
          message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          notification: Type.String({ format: 'uri', readOnly: true }),
          phone: Type.String({ maxLength: 128 }),
          received_at: Type.String({ format: 'date-time', readOnly: true }),
          segments_count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sender: Type.String({ format: 'uri', readOnly: true }),
          sent_at: Type.String({ format: 'date-time', readOnly: true }),
          state: EmailStateEnumSchema,
          url: Type.String({ format: 'uri', readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
