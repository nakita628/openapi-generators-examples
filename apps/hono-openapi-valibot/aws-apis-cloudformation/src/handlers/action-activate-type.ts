import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ActivateTypeOutputSchema,
  RoleArnSchema,
  LogGroupNameSchema,
  CFNRegistryExceptionSchema,
  TypeNotFoundExceptionSchema,
} from '../components'

export const actionActivateTypeHandler = new Hono()
  .get(
    '/#Action=ActivateType',
    describeRoute({
      operationId: 'GET_ActivateType',
      description:
        '<p>Activates a public third-party extension, making it available for use in stack templates. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html">Using public extensions</a> in the <i>CloudFormation User Guide</i>.</p> <p>Once you have activated a public third-party extension in your account and Region, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ActivateTypeOutputSchema) } },
        },
        '480': {
          description: 'CFNRegistryException',
          content: { 'text/xml': { schema: resolver(CFNRegistryExceptionSchema) } },
        },
        '481': {
          description: 'TypeNotFoundException',
          content: { 'text/xml': { schema: resolver(TypeNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        PublicTypeArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type\/.+\/[0-9a-zA-Z]{12,40}\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        PublisherId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[0-9a-zA-Z]{12,40}/),
            v.minCodePoints(1),
            v.maxCodePoints(40),
          ),
        ),
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        TypeNameAlias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        AutoUpdate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        LoggingConfig: v.optional(
          v.pipe(
            v.object({
              LogRoleArn: v.intersect([
                RoleArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
                  ),
                ),
              ]),
              LogGroupName: v.intersect([
                LogGroupNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
                  ),
                ),
              ]),
            }),
            v.description('Contains logging configuration information for an extension.'),
          ),
        ),
        ExecutionRoleArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(/arn:.+:iam::[0-9]{12}:role\/.+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        VersionBump: v.optional(v.picklist(['MAJOR', 'MINOR'])),
        MajorVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100000),
          ),
        ),
        Action: v.literal('ActivateType'),
        Version: v.literal('2010-05-15'),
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
    '/#Action=ActivateType',
    describeRoute({
      operationId: 'POST_ActivateType',
      description:
        '<p>Activates a public third-party extension, making it available for use in stack templates. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html">Using public extensions</a> in the <i>CloudFormation User Guide</i>.</p> <p>Once you have activated a public third-party extension in your account and Region, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ActivateTypeOutputSchema) } },
        },
        '480': {
          description: 'CFNRegistryException',
          content: { 'text/xml': { schema: resolver(CFNRegistryExceptionSchema) } },
        },
        '481': {
          description: 'TypeNotFoundException',
          content: { 'text/xml': { schema: resolver(TypeNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ActivateType'), Version: v.literal('2010-05-15') }),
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
