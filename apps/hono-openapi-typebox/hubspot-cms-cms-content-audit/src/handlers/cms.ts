import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CmsAuditLoggingExportSettingsSchema,
  CollectionResponsePublicAuditLogSchema,
  ErrorResponse,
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

export const cmsHandler = new Hono()
  .get(
    '/cms/audit-logs/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve logs',
      description:
        'Retrieve audit logs for the CMS in your HubSpot account. This endpoint allows you to filter logs by user, event type, object type, and object ID. It supports pagination and sorting, making it easier to navigate through large sets of log data. Use this endpoint to monitor changes and activities within your CMS.',
      operationId: 'get-/cms/audit-logs/2026-09_/cms/audit-logs/v3',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CollectionResponsePublicAuditLogSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['cms.audit_logs.read'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          before: Type.Optional(Type.String({ examples: [null] })),
          eventType: Type.Optional(
            Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
          objectId: Type.Optional(
            Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          ),
          objectType: Type.Optional(
            Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          ),
          sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
          userId: Type.Optional(
            Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/audit-logs/2026-09/export',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Export Logs',
      description:
        'Export CMS audit logs based on specified settings. This endpoint allows users to export logs in various formats such as XLS, XLSX, or CSV. The request requires specifying details like the email, portal ID, and recipient user IDs. This is useful for auditing and monitoring changes within the CMS.',
      operationId: 'post-/cms/audit-logs/2026-09/export_/cms/audit-logs/2026-03/export',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['cms.audit_logs.read'] }],
    }),
    validator('json', toStandardSchemaV1(CmsAuditLoggingExportSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
