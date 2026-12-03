import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deleteConnectorProfileHandler = new Hono().post(
  '/delete-connector-profile',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      connectorProfileName: v.pipe(
        v.pipe(v.string(), v.regex(/[\w\/!@#+=.-]+/), v.maxCodePoints(256)),
        v.description(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
        ),
      ),
      forceDelete: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
