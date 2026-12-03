import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EmailSchema, PaginatedEmailListSchema, PatchedEmailSchema } from '../components'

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

export const emailsHandler = new Hono()
  .get(
    '/emails/',
    describeRoute({
      operationId: 'emails_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedEmailListSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedEmailListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['emails'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(Type.String()),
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
          external_id: Type.Optional(Type.String()),
          external_id__icontains: Type.Optional(Type.String()),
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
          from_email: Type.Optional(Type.String()),
          from_email__icontains: Type.Optional(Type.String()),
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
          reply_to_email: Type.Optional(Type.String()),
          reply_to_email__icontains: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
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
          subject: Type.Optional(Type.String()),
          subject__icontains: Type.Optional(Type.String()),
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
    '/emails/',
    describeRoute({
      operationId: 'emails_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(EmailSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(EmailSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['emails'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EmailSchema)),
    validator('form', toStandardSchemaV1(EmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:id/',
    describeRoute({
      operationId: 'emails_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(EmailSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(EmailSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['emails'],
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
    '/emails/:id/',
    describeRoute({
      operationId: 'emails_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(EmailSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(EmailSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['emails'],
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
    validator('json', toStandardSchemaV1(EmailSchema)),
    validator('form', toStandardSchemaV1(EmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/emails/:id/',
    describeRoute({
      operationId: 'emails_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['emails'],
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
    '/emails/:id/',
    describeRoute({
      operationId: 'emails_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(EmailSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(EmailSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['emails'],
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
    validator('json', toStandardSchemaV1(PatchedEmailSchema)),
    validator('form', toStandardSchemaV1(PatchedEmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/:id/resend/',
    describeRoute({
      operationId: 'emails_resend_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(EmailSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(EmailSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['emails'],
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
    validator('json', toStandardSchemaV1(EmailSchema)),
    validator('form', toStandardSchemaV1(EmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
