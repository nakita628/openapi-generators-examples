import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const actionDeleteInternetGatewayHandler = new Hono()
  .get(
    '/#Action=DeleteInternetGateway',
    describeRoute({
      operationId: 'GET_DeleteInternetGateway',
      description:
        'Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        InternetGatewayId: v.string(),
        Action: v.literal('DeleteInternetGateway'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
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
    '/#Action=DeleteInternetGateway',
    describeRoute({
      operationId: 'POST_DeleteInternetGateway',
      description:
        'Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DeleteInternetGateway'), Version: v.literal('2016-11-15') }),
    ),
    validator(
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
