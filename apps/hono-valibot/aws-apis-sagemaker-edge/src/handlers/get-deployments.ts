import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getDeploymentsHandler = new Hono().post(
  '/GetDeployments',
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
      DeviceName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        v.description(
          'The unique name of the device you want to get the configuration of active deployments from.',
        ),
      ),
      DeviceFleetName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        v.description('The name of the fleet that the device belongs to.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
