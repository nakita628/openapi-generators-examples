import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginatedPushNotificationListSchema,
  PatchedPushNotificationSchema,
  PushNotificationSchema,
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

export const pushNotificationsHandler = new Hono()
  .get(
    '/push_notifications/',
    describeRoute({
      operationId: 'push_notifications_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedPushNotificationListSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PaginatedPushNotificationListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['push_notifications'],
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
          event: Type.Optional(
            Type.Union([
              Type.Literal('create'),
              Type.Literal('assign'),
              Type.Literal('unassign'),
              Type.Literal('reject'),
              Type.Literal('accept'),
              Type.Literal('unaccept'),
              Type.Literal('transit'),
              Type.Literal('activate'),
              Type.Literal('complete'),
              Type.Literal('fail'),
              Type.Literal('cancel'),
              Type.Literal('assignee_near'),
              Type.Literal('assignee_away'),
              Type.Literal('updated'),
            ]),
          ),
          event__in: Type.Optional(Type.String()),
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
          pending_at__date: Type.Optional(Type.String({ format: 'date' })),
          pending_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
          pending_at__gt: Type.Optional(Type.String()),
          pending_at__gt_or_isnull: Type.Optional(Type.String()),
          pending_at__gte: Type.Optional(Type.String()),
          pending_at__gte_or_isnull: Type.Optional(Type.String()),
          pending_at__lt: Type.Optional(Type.String()),
          pending_at__lt_or_isnull: Type.Optional(Type.String()),
          pending_at__lte: Type.Optional(Type.String()),
          pending_at__lte_or_isnull: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
          state: Type.Optional(
            Type.Union([
              Type.Literal('queued'),
              Type.Literal('pending'),
              Type.Literal('failed'),
              Type.Literal('sent'),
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
    '/push_notifications/',
    describeRoute({
      operationId: 'push_notifications_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PushNotificationSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PushNotificationSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['push_notifications'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PushNotificationSchema)),
    validator('form', toStandardSchemaV1(PushNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/push_notifications/:id/',
    describeRoute({
      operationId: 'push_notifications_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PushNotificationSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PushNotificationSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['push_notifications'],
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
    '/push_notifications/:id/',
    describeRoute({
      operationId: 'push_notifications_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PushNotificationSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PushNotificationSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['push_notifications'],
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
    validator('json', toStandardSchemaV1(PushNotificationSchema)),
    validator('form', toStandardSchemaV1(PushNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/push_notifications/:id/',
    describeRoute({
      operationId: 'push_notifications_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['push_notifications'],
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
    '/push_notifications/:id/',
    describeRoute({
      operationId: 'push_notifications_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PushNotificationSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PushNotificationSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['push_notifications'],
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
    validator('json', toStandardSchemaV1(PatchedPushNotificationSchema)),
    validator('form', toStandardSchemaV1(PatchedPushNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push_notifications/:id/resend/',
    describeRoute({
      operationId: 'push_notifications_resend_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PushNotificationSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(toStandardSchemaV1(PushNotificationSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['push_notifications'],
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
    validator('json', toStandardSchemaV1(PushNotificationSchema)),
    validator('form', toStandardSchemaV1(PushNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
