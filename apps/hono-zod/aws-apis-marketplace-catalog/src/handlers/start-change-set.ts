import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ChangeSchema, TagSchema } from '../components'

export const startChangeSetHandler = new Hono().post(
  '/StartChangeSet',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      Catalog: z
        .string()
        .regex(/^[a-zA-Z]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
        }),
      ChangeSet: z
        .array(ChangeSchema)
        .min(1)
        .max(20)
        .meta({ description: 'Array of <code>change</code> object.' }),
      ChangeSetName: z
        .string()
        .regex(/^[\w\s+=.:@-]+$/)
        .min(1)
        .max(100)
        .meta({
          description:
            'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
        })
        .exactOptional(),
      ClientRequestToken: z
        .string()
        .regex(/^[!-~]+$/)
        .min(1)
        .max(64)
        .meta({ description: 'A unique token to identify the request to ensure idempotency.' })
        .exactOptional(),
      ChangeSetTags: z
        .array(TagSchema)
        .min(1)
        .max(200)
        .meta({
          description:
            'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
