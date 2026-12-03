import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ActionResponseWithSingleResultURISchema,
  PublicExportRequestSchema,
  PublicExportResponseSchema,
  TaskLocatorSchema,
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

export const crmHandler = new Hono()
  .post(
    '/crm/exports/2026-09/export/async',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Start an export',
      description: 'Begins exporting CRM data for the portal as specified in the request body',
      operationId: 'post-/crm/exports/2026-09/export/async_start',
      responses: {
        '202': {
          description: 'accepted',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskLocatorSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.export'] }],
    }),
    validator('json', toStandardSchemaV1(PublicExportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/exports/2026-09/export/async/tasks/:taskId/status',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Get the status of the export including the URL to download the file',
      description:
        'Returns the status of the export with taskId, including the URL of the resulting file if the export status is COMPLETE',
      operationId: 'get-/crm/exports/2026-09/export/async/tasks/{taskId}/status_getStatus',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ActionResponseWithSingleResultURISchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.export'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/exports/2026-09/export/:exportId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve details of a specific export by its unique ID.',
      description:
        'Retrieve detailed information about a specific CRM export, including its current state and properties.',
      operationId: 'get-/crm/exports/2026-09/export/{exportId}_getById',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicExportResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.export'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          exportId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
