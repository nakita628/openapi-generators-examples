import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:org_id/groups',
    sValidator('param', z.object({ org_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'page-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/groups',
    sValidator('param', z.object({ org_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        name: z.string().meta({ description: 'Name of the group' }),
        description: z
          .string()
          .meta({ description: 'Description to describe the group' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/groups/:group_id',
    sValidator('param', z.object({ org_id: z.string(), group_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/groups/:group_id',
    sValidator('param', z.object({ org_id: z.string(), group_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/usage_export_job',
    sValidator('param', z.object({ org_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        start: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
          }),
        end: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
          }),
        shared_org_ids: z
          .array(
            z
              .uuid()
              .meta({
                description:
                  'Additional shared org IDs to to include data for in the generated usage export.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/usage_export_job/:usage_export_job_id',
    sValidator('param', z.object({ org_id: z.string(), usage_export_job_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
