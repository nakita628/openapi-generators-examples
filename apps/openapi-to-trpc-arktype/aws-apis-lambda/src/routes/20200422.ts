import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CodeSigningPolicySchema,
  CreateCodeSigningConfigResponseSchema,
  DeleteCodeSigningConfigResponseSchema,
  GetCodeSigningConfigResponseSchema,
  ListCodeSigningConfigsResponseSchema,
  ListFunctionsByCodeSigningConfigResponseSchema,
  SigningProfileVersionArnsSchema,
  UpdateCodeSigningConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const _20200422Router = t.router({
  get20200422CodeSigningConfigs: t.procedure
    .input(
      type({ 'Marker?': 'string', 'MaxItems?': 'number.integer >= 1 & number.integer <= 10000' }),
    )
    .output(ListCodeSigningConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200422CodeSigningConfigs: t.procedure
    .input(
      type({
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Descriptive name for this code signing configuration.'),
        AllowedPublishers: type({
          'SigningProfileVersionArns?': type(SigningProfileVersionArnsSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) for each of the signing profiles. A signing profile defines a trusted user who can sign a code package. ',
            ),
          ),
        }).describe('List of signing profiles that can sign a code package. '),
        'CodeSigningPolicies?': type({
          'UntrustedArtifactOnDeployment?': type(CodeSigningPolicySchema).and(
            type('unknown').describe(
              '<p>Code signing configuration policy for deployment validation failure. If you set the policy to <code>Enforce</code>, Lambda blocks the deployment request if signature validation checks fail. If you set the policy to <code>Warn</code>, Lambda allows the deployment and creates a CloudWatch log. </p> <p>Default value: <code>Warn</code> </p>',
            ),
          ),
        }).describe(
          'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
        ),
      }),
    )
    .output(CreateCodeSigningConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200422CodeSigningConfigsCodeSigningConfigArn: t.procedure
    .input(
      type({
        CodeSigningConfigArn: type('string')
          .and(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
          )
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      }),
    )
    .output(GetCodeSigningConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200422CodeSigningConfigsCodeSigningConfigArn: t.procedure
    .input(
      type({
        CodeSigningConfigArn: type('string')
          .and(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
          )
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Descriptive name for this code signing configuration.'),
        'AllowedPublishers?': type({
          'SigningProfileVersionArns?': type(SigningProfileVersionArnsSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) for each of the signing profiles. A signing profile defines a trusted user who can sign a code package. ',
            ),
          ),
        }).describe('List of signing profiles that can sign a code package. '),
        'CodeSigningPolicies?': type({
          'UntrustedArtifactOnDeployment?': type(CodeSigningPolicySchema).and(
            type('unknown').describe(
              '<p>Code signing configuration policy for deployment validation failure. If you set the policy to <code>Enforce</code>, Lambda blocks the deployment request if signature validation checks fail. If you set the policy to <code>Warn</code>, Lambda allows the deployment and creates a CloudWatch log. </p> <p>Default value: <code>Warn</code> </p>',
            ),
          ),
        }).describe(
          'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
        ),
      }),
    )
    .output(UpdateCodeSigningConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200422CodeSigningConfigsCodeSigningConfigArn: t.procedure
    .input(
      type({
        CodeSigningConfigArn: type('string')
          .and(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
          )
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      }),
    )
    .output(DeleteCodeSigningConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200422CodeSigningConfigsCodeSigningConfigArnFunctions: t.procedure
    .input(
      type({
        CodeSigningConfigArn: type('string')
          .and(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
          )
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        'Marker?': 'string',
        'MaxItems?': 'number.integer >= 1 & number.integer <= 10000',
      }),
    )
    .output(ListFunctionsByCodeSigningConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
