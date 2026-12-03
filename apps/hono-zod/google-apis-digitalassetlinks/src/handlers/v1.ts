import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BulkCheckRequestSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/assetlinks:bulkCheck',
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
    sValidator('json', BulkCheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assetlinks:check',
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
        relation: z.string().exactOptional(),
        'source.androidApp.certificate.sha256Fingerprint': z.string().exactOptional(),
        'source.androidApp.packageName': z.string().exactOptional(),
        'source.web.site': z.string().exactOptional(),
        'target.androidApp.certificate.sha256Fingerprint': z.string().exactOptional(),
        'target.androidApp.packageName': z.string().exactOptional(),
        'target.web.site': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/statements:list',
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
        relation: z.string().exactOptional(),
        'source.androidApp.certificate.sha256Fingerprint': z.string().exactOptional(),
        'source.androidApp.packageName': z.string().exactOptional(),
        'source.web.site': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
