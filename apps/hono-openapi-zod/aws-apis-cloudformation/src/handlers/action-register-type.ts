import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RoleArnSchema,
  LogGroupNameSchema,
  CFNRegistryExceptionSchema,
  RegisterTypeOutputSchema,
} from '../components'

export const actionRegisterTypeHandler = new Hono()
  .get(
    '/#Action=RegisterType',
    describeRoute({
      operationId: 'GET_RegisterType',
      description:
        '<p>Registers an extension with the CloudFormation service. Registering an extension makes it available for use in CloudFormation templates in your Amazon Web Services account, and includes:</p> <ul> <li> <p>Validating the extension schema.</p> </li> <li> <p>Determining which handlers, if any, have been specified for the extension.</p> </li> <li> <p>Making the extension available for use in your account.</p> </li> </ul> <p>For more information about how to develop extensions and ready them for registration, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-types.html">Creating Resource Providers</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>You can have a maximum of 50 resource extension versions registered at a time. This maximum is per account and per Region. Use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeregisterType.html">DeregisterType</a> to deregister specific extension versions if necessary.</p> <p>Once you have initiated a registration request using <a>RegisterType</a>, you can use <a>DescribeTypeRegistration</a> to monitor the progress of the registration request.</p> <p>Once you have registered a private extension in your account and Region, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RegisterTypeOutputSchema) } },
        },
        '480': {
          description: 'CFNRegistryException',
          content: { 'text/xml': { schema: resolver(CFNRegistryExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
        TypeName: z
          .string()
          .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .min(10)
          .max(204),
        SchemaHandlerPackage: z.string().min(1).max(4096),
        LoggingConfig: z
          .object({
            LogRoleArn: z.intersection(
              RoleArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
                }),
            ),
            LogGroupName: z.intersection(
              LogGroupNameSchema,
              z
                .any()
                .meta({
                  description:
                    "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
                }),
            ),
          })
          .meta({ description: 'Contains logging configuration information for an extension.' })
          .exactOptional(),
        ExecutionRoleArn: z
          .string()
          .regex(/arn:.+:iam::[0-9]{12}:role\/.+/)
          .min(1)
          .max(256)
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .min(1)
          .max(128)
          .exactOptional(),
        Action: z.literal('RegisterType'),
        Version: z.literal('2010-05-15'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=RegisterType',
    describeRoute({
      operationId: 'POST_RegisterType',
      description:
        '<p>Registers an extension with the CloudFormation service. Registering an extension makes it available for use in CloudFormation templates in your Amazon Web Services account, and includes:</p> <ul> <li> <p>Validating the extension schema.</p> </li> <li> <p>Determining which handlers, if any, have been specified for the extension.</p> </li> <li> <p>Making the extension available for use in your account.</p> </li> </ul> <p>For more information about how to develop extensions and ready them for registration, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-types.html">Creating Resource Providers</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>You can have a maximum of 50 resource extension versions registered at a time. This maximum is per account and per Region. Use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeregisterType.html">DeregisterType</a> to deregister specific extension versions if necessary.</p> <p>Once you have initiated a registration request using <a>RegisterType</a>, you can use <a>DescribeTypeRegistration</a> to monitor the progress of the registration request.</p> <p>Once you have registered a private extension in your account and Region, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RegisterTypeOutputSchema) } },
        },
        '480': {
          description: 'CFNRegistryException',
          content: { 'text/xml': { schema: resolver(CFNRegistryExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('RegisterType'), Version: z.literal('2010-05-15') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
