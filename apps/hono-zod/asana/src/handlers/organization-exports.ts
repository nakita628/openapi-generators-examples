import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OrganizationExportRequestSchema } from '../components'

export const organizationExportsHandler = new Hono()
  .post(
    '/organization_exports',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['created_at', 'download_url', 'organization', 'organization.name', 'state']),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: OrganizationExportRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization_exports/:organization_export_gid',
    sValidator('param', z.object({ organization_export_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['created_at', 'download_url', 'organization', 'organization.name', 'state']),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
