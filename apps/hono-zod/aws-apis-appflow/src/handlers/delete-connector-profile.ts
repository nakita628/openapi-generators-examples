import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deleteConnectorProfileHandler = new Hono().post(
  '/delete-connector-profile',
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
      connectorProfileName: z
        .string()
        .regex(/[\w\/!@#+=.-]+/)
        .max(256)
        .meta({
          description:
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
        }),
      forceDelete: z
        .boolean()
        .meta({
          description:
            ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
