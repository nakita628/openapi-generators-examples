import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(ExportResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', ExportRequestSchema),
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
          content: { 'application/json': { schema: resolver(ExportStatusResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', v.object({ exportId: v.string() })),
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
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', v.object({ exportId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
