import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const statsHandler = new Hono()
  .get(
    '/stats/usage',
    describeRoute({
      operationId: 'get_usage_stats_resource',
      responses: { '200': { description: 'Success' } },
      tags: ['stats'],
    }),
    validator(
      'query',
      z.object({
        inbox_id: z.string().exactOptional(),
        start_date: z.string().default('2023-01-31T13:36:39'),
        end_date: z.string().default('2023-03-02T13:36:39'),
        excel_output: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id',
    describeRoute({
      description:
        'Compute and return statistics on the given inbox, optionally restricted to a date range and a field.\n\nStats will return per field:\n- accuracy\n- precision\n- f1 score\n- recall\n\n**Note** Depending on the date range and fields, computation might be intensive\n\n**Permission required:** view_statistics',
      operationId: 'get_stats_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get inbox statistics',
      tags: ['stats'],
    }),
    validator('param', z.object({ inbox_id: z.string() })),
    validator(
      'query',
      z.object({
        field_name: z.string().exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
        version_name: z
          .string()
          .regex(/^[A-z0-9_-]+$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/automation_blockers',
    describeRoute({
      description: '**Permission required:** view_statistics',
      operationId: 'get_automation_blockers_stats',
      responses: {
        '400': { description: 'Not Supported' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get summary or details of automation blockers',
      tags: ['stats'],
    }),
    validator('param', z.object({ inbox_id: z.string() })),
    validator(
      'query',
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .default('2023-02-02T13:36:39.252495')
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .default('2023-03-02T13:36:39.252527')
          .exactOptional(),
        version_name: z
          .string()
          .regex(/^[A-z0-9_-]+$/)
          .default('predicted')
          .exactOptional(),
        include_detail: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stats/:inbox_id/blue_dots',
    describeRoute({
      description:
        'Compute and return the blue dots statistics, optionally restricted to date range, fields and versions\n\n**Permission required:** submit',
      operationId: 'post_blue_dots_resource',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Document evaluation missing' },
      },
      summary: 'Get the Blue Dots statistics for the inbox',
      tags: ['stats'],
    }),
    validator('param', z.object({ inbox_id: z.string() })),
    validator(
      'form',
      z.object({
        end_date: z.iso
          .datetime({ offset: true })
          .default('2023-03-02T13:36:39.250962')
          .exactOptional(),
        fields_to_exclude: z
          .string()
          .default('')
          .meta({ description: 'gross_amount,due_date' })
          .exactOptional(),
        level: z
          .string()
          .default('file')
          .meta({ description: 'possible values: file, field' })
          .exactOptional(),
        option_level_fields: z
          .string()
          .default('')
          .meta({ description: 'invoice,receipt' })
          .exactOptional(),
        start_date: z.iso
          .datetime({ offset: true })
          .default('2023-02-02T13:36:39.250933')
          .exactOptional(),
        version_name: z
          .string()
          .regex(/^[A-z0-9_-]+$/)
          .default('submitted')
          .meta({ description: 'provide the version name to evaluate' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/evaluated_versions',
    describeRoute({
      description:
        'If filter_on_version_date is True, the document\nversions are filtered by timestamp, otherwise, documents are filtered by receive_time.\n\n**Permission required:** view_statistics',
      operationId: 'get_evaluated_versions',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get the documents with evaluated versions',
      tags: ['stats'],
    }),
    validator('param', z.object({ inbox_id: z.string() })),
    validator(
      'query',
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .default('2023-02-02T13:36:39.251355')
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .default('2023-03-02T13:36:39.251385')
          .exactOptional(),
        filter_versions: z.stringbool().default(false).exactOptional(),
        last_one_only: z.stringbool().default(true).exactOptional(),
        version_name: z
          .string()
          .regex(/^[A-z0-9_-]+$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/processing',
    describeRoute({
      description:
        '**This endpoint is in _preview_ and its interface may change.**\n\nCompute statistics over the documents in the inbox. These stats include:\n- mean\n- min\n- max\n- standard deviation\n- 50th percentile\n- 95th percentile\n- 99th percentile\n\nDocuments are grouped by their page count: this is currently the *only* supported group by attribute.\n\nDocuments can be further filter by any given start or end date: the filter will apply to the start\nprocessing date, and *not* to the done date.\n\n**Permission required:** view_statistics',
      operationId: 'get_processing_stats',
      responses: {
        '400': { description: 'Not Supported' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get processing runtime stats',
      tags: ['stats'],
    }),
    validator('param', z.object({ inbox_id: z.string() })),
    validator(
      'query',
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .default('2023-02-02T13:36:39.251761')
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .default('2023-03-02T13:36:39.251794')
          .exactOptional(),
        group_by: z.string().default('pages').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/volume',
    describeRoute({
      operationId: 'get_volume_stats',
      responses: {
        '400': { description: 'Not Supported' },
        '403': { description: 'Permission insufficient' },
      },
      summary: '**Permission required:** view_statistics',
      tags: ['stats'],
    }),
    validator('param', z.object({ inbox_id: z.string() })),
    validator(
      'query',
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .default('2023-02-02T13:36:39.252098')
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .default('2023-03-02T13:36:39.252127')
          .exactOptional(),
        status: z.string().default('to_review').exactOptional(),
        user: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:scope/accuracy',
    describeRoute({
      description: '**Permission required:** view_statistics',
      operationId: 'get_accuracy_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get the Accuracy counts on documents, sections and fields in the given inbox',
      tags: ['stats'],
    }),
    validator('param', z.object({ scope: z.string() })),
    validator(
      'query',
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .default('2023-02-02T13:36:39.250494')
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .default('2023-03-02T13:36:39.250527')
          .exactOptional(),
        stp_files_only: z.stringbool().default(false).exactOptional(),
        stp_fields_only: z.stringbool().default(false).exactOptional(),
        version_name: z
          .string()
          .regex(/^[A-z0-9_-]+$/)
          .exactOptional(),
        filter_by: z
          .string()
          .regex(/^[A-z0-9_-]+$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:scope/stp',
    describeRoute({
      description: '**Permission required:** view_statistics',
      operationId: 'get_stp_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get the STP counts on documents, sections and fields in the given inbox',
      tags: ['stats'],
    }),
    validator('param', z.object({ scope: z.string() })),
    validator(
      'query',
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .default('2023-02-02T13:36:39.250021')
          .exactOptional(),
        end_date: z.iso
          .datetime({ offset: true })
          .default('2023-03-02T13:36:39.250091')
          .exactOptional(),
        version_name: z
          .string()
          .regex(/^[A-z0-9_-]+$/)
          .default('predicted')
          .exactOptional(),
        filter_by: z
          .string()
          .regex(/^[A-z0-9_-]+$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
