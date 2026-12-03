import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  CreateGroupResultSchema,
  NullableBooleanSchema,
  TagSchema,
} from '../components'

export const createGroupHandler = new Hono().post(
  '/CreateGroup',
  describeRoute({
    operationId: 'CreateGroup',
    description: 'Creates a group resource with a name and a filter expression. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateGroupResultSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
      },
    },
  }),
  validator(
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
  validator(
    'json',
    z.object({
      GroupName: z
        .string()
        .min(1)
        .max(32)
        .meta({
          description:
            'The case-sensitive name of the new group. Default is a reserved name and names must be unique.',
        }),
      FilterExpression: z
        .string()
        .meta({ description: 'The filter expression defining criteria by which to group traces.' })
        .exactOptional(),
      InsightsConfiguration: z
        .object({
          InsightsEnabled: z
            .intersection(
              NullableBooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
                }),
            )
            .exactOptional(),
          NotificationsEnabled: z
            .intersection(
              NullableBooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The structure containing configurations related to insights.' })
        .exactOptional(),
      Tags: z
        .array(TagSchema)
        .min(0)
        .max(200)
        .meta({
          description:
            '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
