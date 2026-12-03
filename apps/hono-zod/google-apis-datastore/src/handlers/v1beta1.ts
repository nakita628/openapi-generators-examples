import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  GoogleDatastoreAdminV1beta1ExportEntitiesRequestSchema,
  GoogleDatastoreAdminV1beta1ImportEntitiesRequestSchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .post(
    '/v1beta1/projects/:projectId:export',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    sValidator('json', GoogleDatastoreAdminV1beta1ExportEntitiesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/projects/:projectId:import',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    sValidator('json', GoogleDatastoreAdminV1beta1ImportEntitiesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
