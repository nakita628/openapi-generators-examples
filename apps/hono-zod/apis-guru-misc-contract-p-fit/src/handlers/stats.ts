import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statsHandler = new Hono()
  .get(
    '/stats/usage',
    sValidator(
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
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ scope: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ scope: z.string() })),
    sValidator(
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
