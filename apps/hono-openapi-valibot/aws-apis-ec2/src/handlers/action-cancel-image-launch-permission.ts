import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CancelImageLaunchPermissionResultSchema } from '../components'

export const actionCancelImageLaunchPermissionHandler = new Hono()
  .get(
    '/#Action=CancelImageLaunchPermission',
    describeRoute({
      operationId: 'GET_CancelImageLaunchPermission',
      description:
        'Removes your Amazon Web Services account from the launch permissions for the specified AMI. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/cancel-sharing-an-AMI.html"> Cancel having an AMI shared with your Amazon Web Services account</a> in the <i>Amazon EC2 User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CancelImageLaunchPermissionResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ImageId: v.string(),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('CancelImageLaunchPermission'),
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
    '/#Action=CancelImageLaunchPermission',
    describeRoute({
      operationId: 'POST_CancelImageLaunchPermission',
      description:
        'Removes your Amazon Web Services account from the launch permissions for the specified AMI. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/cancel-sharing-an-AMI.html"> Cancel having an AMI shared with your Amazon Web Services account</a> in the <i>Amazon EC2 User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CancelImageLaunchPermissionResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('CancelImageLaunchPermission'),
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
