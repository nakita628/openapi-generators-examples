import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ExportsActivityRequestSchema,
  ExportsAllowlistRequestSchema,
  ExportSchema,
  ExportsInfoRequestSchema,
  ExportsListRequestSchema,
  ExportsListResponseSchema,
  ExportsRejectsRequestSchema,
  ExportsWhitelistRequestSchema,
  ExportNotFoundResponse,
  UnauthorizedResponse,
  ServerErrorResponse,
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

export const exportsHandler = new Hono()
  .post(
    '/exports/info',
    describeRoute({
      tags: ['Exports'],
      summary: 'Get export job information',
      description:
        'Returns information about an export job including status and download URL when complete.',
      operationId: 'exports/info',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ExportSchema)) } },
        },
        '401': UnauthorizedResponse,
        '404': ExportNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ExportsInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/list',
    describeRoute({
      tags: ['Exports'],
      summary: 'List export jobs',
      description: 'Returns a list of all export jobs for the account.',
      operationId: 'exports/list',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExportsListResponseSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ExportsListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/rejects',
    describeRoute({
      tags: ['Exports'],
      summary: 'Export rejection blacklist',
      description:
        'Begins an export of your rejection blacklist. The blacklist will be exported to a zip archive containing a single file named rejects.csv.',
      operationId: 'exports/rejects',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ExportSchema)) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ExportsRejectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/whitelist',
    describeRoute({
      tags: ['Exports'],
      summary: 'Export rejection allowlist (legacy)',
      description:
        'Begins an export of your rejection allowlist. The allowlist will be exported to a zip archive containing a single file named allowlist.csv.',
      operationId: 'exports/whitelist',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ExportSchema)) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ExportsWhitelistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/allowlist',
    describeRoute({
      tags: ['Exports'],
      summary: 'Export rejection allowlist',
      description:
        'Begins an export of your rejection allowlist. The allowlist will be exported to a zip archive containing a single file named allowlist.csv.',
      operationId: 'exports/allowlist',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ExportSchema)) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ExportsAllowlistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/activity',
    describeRoute({
      tags: ['Exports'],
      summary: 'Export activity history',
      description:
        'Begins an export of your activity history. The activity will be exported to a zip archive containing a single file named activity.csv with message details and custom metadata fields.',
      operationId: 'exports/activity',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ExportSchema)) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ExportsActivityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
