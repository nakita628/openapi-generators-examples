import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'Attribute?': 'string',
        'Description?': type({
          'Value?': type(StringSchema).and(
            type('unknown').describe('The attribute value. The value is case-sensitive.'),
          ),
        }).describe('Describes a value for a resource attribute that is a String.'),
        ImageId: 'string',
        'LaunchPermission?': type({
          'Add?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(LaunchPermissionSchema).and('unknown')).array(),
            ),
          ).and(
            type('unknown').describe(
              'The Amazon Web Services account ID, organization ARN, or OU ARN to add to the list of launch permissions for the AMI.',
            ),
          ),
          'Remove?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(LaunchPermissionSchema).and('unknown')).array(),
            ),
          ).and(
            type('unknown').describe(
              'The Amazon Web Services account ID, organization ARN, or OU ARN to remove from the list of launch permissions for the AMI.',
            ),
          ),
        }).describe('Describes a launch permission modification.'),
        'OperationType?': "'add' | 'remove'",
        'ProductCode?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'UserGroup?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'UserId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Value?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'OrganizationArn?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'OrganizationalUnitArn?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'ImdsSupport?': type({
          'Value?': type(StringSchema).and(
            type('unknown').describe('The attribute value. The value is case-sensitive.'),
          ),
        }).describe('Describes a value for a resource attribute that is a String.'),
        Action: "'ModifyImageAttribute'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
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
    validator('query', type({ Action: "'ModifyImageAttribute'", Version: "'2016-11-15'" })),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
