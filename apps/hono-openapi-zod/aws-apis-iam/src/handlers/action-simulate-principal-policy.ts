import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  NoSuchEntityExceptionSchema,
  PolicyDocumentTypeSchema,
  SimulatePolicyResponseSchema,
  ActionNameTypeSchema,
  ResourceNameTypeSchema,
  PolicyEvaluationExceptionSchema,
  ContextKeyNameTypeSchema,
  ContextKeyTypeEnumSchema,
  ContextKeyValueTypeSchema,
} from '../components'

export const actionSimulatePrincipalPolicyHandler = new Hono()
  .get(
    '/#Action=SimulatePrincipalPolicy',
    describeRoute({
      operationId: 'GET_SimulatePrincipalPolicy',
      description:
        "<p>Simulate how a set of IAM policies attached to an IAM entity works with a list of API operations and Amazon Web Services resources to determine the policies' effective permissions. The entity can be an IAM user, group, or role. If you specify a user, then the simulation also includes all of the policies that are attached to groups that the user belongs to. You can simulate resources that don't exist in your account.</p> <p>You can optionally include a list of one or more additional policies specified as strings to include in the simulation. If you want to simulate only policies specified as strings, use <a>SimulateCustomPolicy</a> instead.</p> <p>You can also optionally include one resource-based policy to be evaluated with each of the resources included in the simulation for IAM users only.</p> <p>The simulation does not perform the API operations; it only checks the authorization to determine if the simulated policies allow or deny the operations.</p> <p> <b>Note:</b> This operation discloses information about the permissions granted to other users. If you do not want users to see other user's permissions, then consider allowing them to use <a>SimulateCustomPolicy</a> instead.</p> <p>Context keys are variables maintained by Amazon Web Services and its services that provide details about the context of an API query request. You can use the <code>Condition</code> element of an IAM policy to evaluate context keys. To get the list of context keys that the policies require for correct simulation, use <a>GetContextKeysForPrincipalPolicy</a>.</p> <p>If the output is long, you can use the <code>MaxItems</code> and <code>Marker</code> parameters to paginate the results.</p> <note> <p>The IAM policy simulator evaluates statements in the identity-based policy and the inputs that you provide during simulation. The policy simulator results can differ from your live Amazon Web Services environment. We recommend that you check your policies against your live Amazon Web Services environment after testing using the policy simulator to confirm that you have the desired results. For more information about using the policy simulator, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html\">Testing IAM policies with the IAM policy simulator </a>in the <i>IAM User Guide</i>.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SimulatePolicyResponseSchema) } },
        },
        '480': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '481': {
          description: 'InvalidInputException',
          content: { 'text/xml': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '482': {
          description: 'PolicyEvaluationException',
          content: { 'text/xml': { schema: resolver(PolicyEvaluationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        PolicySourceArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          }),
        PolicyInputList: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PolicyDocumentTypeSchema),
          )
          .exactOptional(),
        PermissionsBoundaryPolicyInputList: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PolicyDocumentTypeSchema),
          )
          .exactOptional(),
        ActionNames: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ActionNameTypeSchema),
        ),
        ResourceArns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ResourceNameTypeSchema),
          )
          .exactOptional(),
        ResourcePolicy: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(131072)
          .exactOptional(),
        ResourceOwner: z.string().min(1).max(2048).exactOptional(),
        CallerArn: z.string().min(1).max(2048).exactOptional(),
        ContextEntries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  ContextKeyName: z
                    .intersection(
                      ContextKeyNameTypeSchema,
                      z
                        .any()
                        .meta({
                          description:
                            'The full name of a condition context key, including the service prefix. For example, <code>aws:SourceIp</code> or <code>s3:VersionId</code>.',
                        }),
                    )
                    .exactOptional(),
                  ContextKeyValues: z
                    .intersection(
                      z.preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(ContextKeyValueTypeSchema),
                      ),
                      z
                        .any()
                        .meta({
                          description:
                            'The value (or values, if the condition context key supports multiple values) to provide to the simulation when the key is referenced by a <code>Condition</code> element in an input policy.',
                        }),
                    )
                    .exactOptional(),
                  ContextKeyType: z
                    .intersection(
                      ContextKeyTypeEnumSchema,
                      z
                        .any()
                        .meta({
                          description:
                            'The data type of the value (or values) specified in the <code>ContextKeyValues</code> parameter.',
                        }),
                    )
                    .exactOptional(),
                })
                .meta({
                  description:
                    '<p>Contains information about a condition context key. It includes the name of the key and specifies the value (or values, if the context key supports multiple values) to use in the simulation. This information is used when evaluating the <code>Condition</code> elements of the input policies.</p> <p>This data type is used as an input parameter to <a>SimulateCustomPolicy</a> and <a>SimulatePrincipalPolicy</a>.</p>',
                }),
            ),
          )
          .exactOptional(),
        ResourceHandlingOption: z.string().min(1).max(64).exactOptional(),
        MaxItems: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        Marker: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .max(320)
          .exactOptional(),
        Action: z.literal('SimulatePrincipalPolicy'),
        Version: z.literal('2010-05-08'),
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
    '/#Action=SimulatePrincipalPolicy',
    describeRoute({
      operationId: 'POST_SimulatePrincipalPolicy',
      description:
        "<p>Simulate how a set of IAM policies attached to an IAM entity works with a list of API operations and Amazon Web Services resources to determine the policies' effective permissions. The entity can be an IAM user, group, or role. If you specify a user, then the simulation also includes all of the policies that are attached to groups that the user belongs to. You can simulate resources that don't exist in your account.</p> <p>You can optionally include a list of one or more additional policies specified as strings to include in the simulation. If you want to simulate only policies specified as strings, use <a>SimulateCustomPolicy</a> instead.</p> <p>You can also optionally include one resource-based policy to be evaluated with each of the resources included in the simulation for IAM users only.</p> <p>The simulation does not perform the API operations; it only checks the authorization to determine if the simulated policies allow or deny the operations.</p> <p> <b>Note:</b> This operation discloses information about the permissions granted to other users. If you do not want users to see other user's permissions, then consider allowing them to use <a>SimulateCustomPolicy</a> instead.</p> <p>Context keys are variables maintained by Amazon Web Services and its services that provide details about the context of an API query request. You can use the <code>Condition</code> element of an IAM policy to evaluate context keys. To get the list of context keys that the policies require for correct simulation, use <a>GetContextKeysForPrincipalPolicy</a>.</p> <p>If the output is long, you can use the <code>MaxItems</code> and <code>Marker</code> parameters to paginate the results.</p> <note> <p>The IAM policy simulator evaluates statements in the identity-based policy and the inputs that you provide during simulation. The policy simulator results can differ from your live Amazon Web Services environment. We recommend that you check your policies against your live Amazon Web Services environment after testing using the policy simulator to confirm that you have the desired results. For more information about using the policy simulator, see <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html\">Testing IAM policies with the IAM policy simulator </a>in the <i>IAM User Guide</i>.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SimulatePolicyResponseSchema) } },
        },
        '480': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '481': {
          description: 'InvalidInputException',
          content: { 'text/xml': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '482': {
          description: 'PolicyEvaluationException',
          content: { 'text/xml': { schema: resolver(PolicyEvaluationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        MaxItems: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('SimulatePrincipalPolicy'),
        Version: z.literal('2010-05-08'),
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
