import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deleteConnectorProfileHandler = new Hono().post(
  '/delete-connector-profile',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      connectorProfileName: type('string')
        .and(/[\w\/!@#+=.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
        ),
      'forceDelete?': type('boolean').describe(
        ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
