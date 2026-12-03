import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PrincipalArnSchema, TrailListSchema, RoleArnSchema, TimestampSchema } from '../components'

export const policyHandler = new Hono()
  .get(
    '/policy/generation/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        includeResourcePlaceholders: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeServiceLevelTemplate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policy/generation/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policy/generation',
    tbValidator(
      'query',
      Type.Object({
        principalArn: Type.Optional(
          Type.String({ pattern: 'arn:[^:]*:iam::[^:]*:(role|user)/.{1,576}' }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policy/generation',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        policyGenerationDetails: Type.Object(
          {
            principalArn: Type.Optional(
              Type.Intersect([
                PrincipalArnSchema,
                Type.Any({
                  description:
                    'The ARN of the IAM entity (user or role) for which you are generating a policy.',
                }),
              ]),
            ),
          },
          {
            description:
              'Contains the ARN details about the IAM entity for which the policy is generated.',
          },
        ),
        cloudTrailDetails: Type.Optional(
          Type.Object(
            {
              trails: Type.Optional(
                Type.Intersect([
                  TrailListSchema,
                  Type.Any({
                    description: 'A <code>Trail</code> object that contains settings for a trail.',
                  }),
                ]),
              ),
              accessRole: Type.Optional(
                Type.Intersect([
                  RoleArnSchema,
                  Type.Any({
                    description:
                      'The ARN of the service role that IAM Access Analyzer uses to access your CloudTrail trail and service last accessed information.',
                  }),
                ]),
              ),
              startTime: Type.Optional(
                Type.Intersect([
                  TimestampSchema,
                  Type.Any({
                    description:
                      'The start of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp before this time are not considered to generate a policy.',
                  }),
                ]),
              ),
              endTime: Type.Optional(
                Type.Intersect([
                  TimestampSchema,
                  Type.Any({
                    description:
                      'The end of the time range for which IAM Access Analyzer reviews your CloudTrail events. Events with a timestamp after this time are not considered to generate a policy. If this is not included in the request, the default value is the current time.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about CloudTrail access.' },
          ),
        ),
        clientToken: Type.Optional(
          Type.String({
            description:
              '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Idempotency ensures that an API request completes only once. With an idempotent request, if the original request completes successfully, the subsequent retries with the same client token return the result from the original successful request and they have no additional effect.</p> <p>If you do not specify a client token, one is automatically generated by the Amazon Web Services SDK.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policy/validation',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        locale: Type.Optional(
          Type.Union(
            [
              Type.Literal('DE'),
              Type.Literal('EN'),
              Type.Literal('ES'),
              Type.Literal('FR'),
              Type.Literal('IT'),
              Type.Literal('JA'),
              Type.Literal('KO'),
              Type.Literal('PT_BR'),
              Type.Literal('ZH_CN'),
              Type.Literal('ZH_TW'),
            ],
            { description: 'The locale to use for localizing the findings.' },
          ),
        ),
        policyDocument: Type.String({
          description: 'The JSON policy document to use as the content for the policy.',
        }),
        policyType: Type.Union(
          [
            Type.Literal('IDENTITY_POLICY'),
            Type.Literal('RESOURCE_POLICY'),
            Type.Literal('SERVICE_CONTROL_POLICY'),
          ],
          {
            description:
              '<p>The type of policy to validate. Identity policies grant permissions to IAM principals. Identity policies include managed and inline policies for IAM roles, users, and groups. They also include service-control policies (SCPs) that are attached to an Amazon Web Services organization, organizational unit (OU), or an account.</p> <p>Resource policies grant permissions on Amazon Web Services resources. Resource policies include trust policies for IAM roles and bucket policies for Amazon S3 buckets. You can provide a generic input such as identity policy or resource policy or a specific input such as managed policy or Amazon S3 bucket policy. </p>',
          },
        ),
        validatePolicyResourceType: Type.Optional(
          Type.Union(
            [
              Type.Literal('AWS::S3::Bucket'),
              Type.Literal('AWS::S3::AccessPoint'),
              Type.Literal('AWS::S3::MultiRegionAccessPoint'),
              Type.Literal('AWS::S3ObjectLambda::AccessPoint'),
              Type.Literal('AWS::IAM::AssumeRolePolicyDocument'),
            ],
            {
              description:
                '<p>The type of resource to attach to your resource policy. Specify a value for the policy validation resource type only if the policy type is <code>RESOURCE_POLICY</code>. For example, to validate a resource policy to attach to an Amazon S3 bucket, you can choose <code>AWS::S3::Bucket</code> for the policy validation resource type.</p> <p>For resource types not supported as valid values, IAM Access Analyzer runs policy checks that apply to all resource policies. For example, to validate a resource policy to attach to a KMS key, do not specify a value for the policy validation resource type and IAM Access Analyzer will run policy checks that apply to all resource policies.</p>',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
