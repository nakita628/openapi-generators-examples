import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ExportCaseCreateBodySchema,
  ExportCaseModelSchema,
  ExportCaseUpdateBodySchema,
  GenericResponseSchema,
  HTTPValidationErrorSchema,
} from '../components'

export const casesHandler = new Hono()
  .get(
    '/cases',
    describeRoute({
      tags: ['Export'],
      summary: 'Get export cases',
      description:
        '**Access:** Any authenticated user.\n\nGets all export cases from the database.',
      operationId: 'get_export_cases_cases_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(v.array(ExportCaseModelSchema)) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cases',
    describeRoute({
      tags: ['Export'],
      summary: 'Create export case',
      description: '**Access:** Admin role required.\n\nCreates a new export case.',
      operationId: 'create_export_case_cases_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(ExportCaseModelSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('json', ExportCaseCreateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cases/:case_id',
    describeRoute({
      tags: ['Export'],
      summary: 'Get a single export case',
      description: '**Access:** Any authenticated user.\n\nGets a specific export case by ID.',
      operationId: 'get_export_case_cases__case_id__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(ExportCaseModelSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator('param', v.object({ case_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cases/:case_id',
    describeRoute({
      tags: ['Export'],
      summary: 'Delete export case',
      description:
        '**Access:** Admin role required.\n\nDeletes an export case.\n    Exports that reference this case will have their export_case set to null.',
      operationId: 'delete_export_case_cases__case_id__delete',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(GenericResponseSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', v.object({ case_id: v.string() })),
    validator(
      'query',
      v.object({
        delete_exports: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cases/:case_id',
    describeRoute({
      tags: ['Export'],
      summary: 'Update export case',
      description: '**Access:** Admin role required.\n\nUpdates an existing export case.',
      operationId: 'update_export_case_cases__case_id__patch',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(GenericResponseSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', v.object({ case_id: v.string() })),
    validator('json', ExportCaseUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cases/:case_id/download',
    describeRoute({
      tags: ['Export'],
      summary: 'Download export case as zip',
      description:
        "**Access:** Any authenticated user.\n\nStreams a zip archive containing every completed export's mp4 for the given case.",
      operationId: 'download_export_case_cases__case_id__download_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator('param', v.object({ case_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
