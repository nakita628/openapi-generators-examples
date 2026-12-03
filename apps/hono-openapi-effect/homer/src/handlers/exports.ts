import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ExportRequestSchema,
  ExportResponseSchema,
  ExportStatusResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExportResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ExportRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ExportStatusResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ exportId: Schema.String }))),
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
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ exportId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
