import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ExportRequestSchema,
  ExportResponseSchema,
  ExportStatusResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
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
    '/exports',
    describeRoute({
      tags: ['Exports'],
      summary: 'Create export (PCAP/TEXT)',
      operationId: 'exportsCreate',
      responses: {
        '201': {
          description: 'Export created',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExportResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ExportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/exports/:exportId',
    describeRoute({
      tags: ['Exports'],
      summary: 'Export status',
      operationId: 'exportsGet',
      responses: {
        '200': {
          description: 'Status',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExportStatusResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ exportId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/exports/:exportId/download',
    describeRoute({
      tags: ['Exports'],
      summary: 'Download export file',
      operationId: 'exportsDownload',
      responses: {
        '200': {
          description: 'Export file (binary)',
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ exportId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
