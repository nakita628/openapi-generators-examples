import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DBEngineVersionSchema,
  CustomDBEngineVersionNotFoundFaultSchema,
  InvalidCustomDBEngineVersionStateFaultSchema,
} from '../components'

export const actionModifyCustomDbEngineVersionHandler = new Hono()
  .get(
    '/#Action=ModifyCustomDBEngineVersion',
    describeRoute({
      operationId: 'GET_ModifyCustomDBEngineVersion',
      description:
        '<p>Modifies the status of a custom engine version (CEV). You can find CEVs to modify by calling <code>DescribeDBEngineVersions</code>.</p> <note> <p>The MediaImport service that imports files from Amazon S3 to create CEVs isn\'t integrated with Amazon Web Services CloudTrail. If you turn on data logging for Amazon RDS in CloudTrail, calls to the <code>ModifyCustomDbEngineVersion</code> event aren\'t logged. However, you might see calls from the API gateway that accesses your Amazon S3 bucket. These calls originate from the MediaImport service for the <code>ModifyCustomDbEngineVersion</code> event.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-cev.html#custom-cev.modify">Modifying CEV status</a> in the <i>Amazon RDS User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBEngineVersionSchema) } },
        },
        '480': {
          description: 'CustomDBEngineVersionNotFoundFault',
          content: { 'text/xml': { schema: resolver(CustomDBEngineVersionNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidCustomDBEngineVersionStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidCustomDBEngineVersionStateFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Engine: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]{1,35}$/),
          v.minCodePoints(1),
          v.maxCodePoints(35),
        ),
        EngineVersion: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9_.-]{1,60}$/),
          v.minCodePoints(1),
          v.maxCodePoints(60),
        ),
        Description: v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
        ),
        Status: v.optional(v.picklist(['available', 'inactive', 'inactive-except-restore'])),
        Action: v.literal('ModifyCustomDBEngineVersion'),
        Version: v.literal('2014-10-31'),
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
    '/#Action=ModifyCustomDBEngineVersion',
    describeRoute({
      operationId: 'POST_ModifyCustomDBEngineVersion',
      description:
        '<p>Modifies the status of a custom engine version (CEV). You can find CEVs to modify by calling <code>DescribeDBEngineVersions</code>.</p> <note> <p>The MediaImport service that imports files from Amazon S3 to create CEVs isn\'t integrated with Amazon Web Services CloudTrail. If you turn on data logging for Amazon RDS in CloudTrail, calls to the <code>ModifyCustomDbEngineVersion</code> event aren\'t logged. However, you might see calls from the API gateway that accesses your Amazon S3 bucket. These calls originate from the MediaImport service for the <code>ModifyCustomDbEngineVersion</code> event.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-cev.html#custom-cev.modify">Modifying CEV status</a> in the <i>Amazon RDS User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBEngineVersionSchema) } },
        },
        '480': {
          description: 'CustomDBEngineVersionNotFoundFault',
          content: { 'text/xml': { schema: resolver(CustomDBEngineVersionNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidCustomDBEngineVersionStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidCustomDBEngineVersionStateFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('ModifyCustomDBEngineVersion'),
        Version: v.literal('2014-10-31'),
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
