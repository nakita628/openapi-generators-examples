import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { StringSchema, LaunchPermissionSchema } from '../components'

export const actionModifyImageAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyImageAttribute',
    describeRoute({
      operationId: 'GET_ModifyImageAttribute',
      description:
        '<p>Modifies the specified attribute of the specified AMI. You can specify only one attribute at a time.</p> <p>To specify the attribute, you can use the <code>Attribute</code> parameter, or one of the following parameters: <code>Description</code>, <code>ImdsSupport</code>, or <code>LaunchPermission</code>.</p> <p>Images with an Amazon Web Services Marketplace product code cannot be made public.</p> <p>To enable the SriovNetSupport enhanced networking attribute of an image, enable SriovNetSupport on an instance and create an AMI from the instance.</p>',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({
        Attribute: v.optional(v.string()),
        Description: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The attribute value. The value is case-sensitive.'),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a String.'),
          ),
        ),
        ImageId: v.string(),
        LaunchPermission: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Add: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([LaunchPermissionSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Web Services account ID, organization ARN, or OU ARN to add to the list of launch permissions for the AMI.',
                    ),
                  ),
                ]),
                Remove: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([LaunchPermissionSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Web Services account ID, organization ARN, or OU ARN to remove from the list of launch permissions for the AMI.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes a launch permission modification.'),
          ),
        ),
        OperationType: v.optional(v.picklist(['add', 'remove'])),
        ProductCode: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        UserGroup: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        UserId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Value: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        OrganizationArn: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        OrganizationalUnitArn: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        ImdsSupport: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The attribute value. The value is case-sensitive.'),
                  ),
                ]),
              }),
            ),
            v.description('Describes a value for a resource attribute that is a String.'),
          ),
        ),
        Action: v.literal('ModifyImageAttribute'),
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
    '/#Action=ModifyImageAttribute',
    describeRoute({
      operationId: 'POST_ModifyImageAttribute',
      description:
        '<p>Modifies the specified attribute of the specified AMI. You can specify only one attribute at a time.</p> <p>To specify the attribute, you can use the <code>Attribute</code> parameter, or one of the following parameters: <code>Description</code>, <code>ImdsSupport</code>, or <code>LaunchPermission</code>.</p> <p>Images with an Amazon Web Services Marketplace product code cannot be made public.</p> <p>To enable the SriovNetSupport enhanced networking attribute of an image, enable SriovNetSupport on an instance and create an AMI from the instance.</p>',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ModifyImageAttribute'), Version: v.literal('2016-11-15') }),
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
