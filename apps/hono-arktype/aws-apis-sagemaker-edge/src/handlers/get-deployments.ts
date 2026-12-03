import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getDeploymentsHandler = new Hono().post(
  '/GetDeployments',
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
      DeviceName: type('string')
        .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe(
          'The unique name of the device you want to get the configuration of active deployments from.',
        ),
      DeviceFleetName: type('string')
        .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the fleet that the device belongs to.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
