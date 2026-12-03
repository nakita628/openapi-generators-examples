import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionSwitchoverBlueGreenDeploymentHandler = new Hono()
  .get(
    '/#Action=SwitchoverBlueGreenDeployment',
    sValidator(
      'query',
      v.object({
        BlueGreenDeploymentIdentifier: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        SwitchoverTimeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 30 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(30),
          ),
        ),
        Action: v.literal('SwitchoverBlueGreenDeployment'),
        Version: v.literal('2014-10-31'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=SwitchoverBlueGreenDeployment',
    sValidator(
      'query',
      v.object({
        Action: v.literal('SwitchoverBlueGreenDeployment'),
        Version: v.literal('2014-10-31'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
