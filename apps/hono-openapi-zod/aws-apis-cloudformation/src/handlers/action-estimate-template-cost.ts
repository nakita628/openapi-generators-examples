import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EstimateTemplateCostOutputSchema,
  ParameterKeySchema,
  ParameterValueSchema,
} from '../components'

export const actionEstimateTemplateCostHandler = new Hono()
  .get(
    '/#Action=EstimateTemplateCost',
    describeRoute({
      operationId: 'GET_EstimateTemplateCost',
      description:
        'Returns the estimated monthly cost of a template. The return value is an Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EstimateTemplateCostOutputSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        TemplateBody: z.string().min(1).exactOptional(),
        TemplateURL: z.string().min(1).max(1024).exactOptional(),
        Parameters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  ParameterKey: z
                    .intersection(
                      ParameterKeySchema,
                      z
                        .any()
                        .meta({
                          description:
                            "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                        }),
                    )
                    .exactOptional(),
                  ParameterValue: z
                    .intersection(
                      ParameterValueSchema,
                      z
                        .any()
                        .meta({ description: 'The input value associated with the parameter.' }),
                    )
                    .exactOptional(),
                  UsePreviousValue: z
                    .intersection(
                      z.stringbool(),
                      z
                        .any()
                        .meta({
                          description:
                            'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                        }),
                    )
                    .exactOptional(),
                  ResolvedValue: z
                    .intersection(
                      ParameterValueSchema,
                      z
                        .any()
                        .meta({
                          description:
                            'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                        }),
                    )
                    .exactOptional(),
                })
                .meta({ description: 'The Parameter data type.' }),
            ),
          )
          .exactOptional(),
        Action: z.literal('EstimateTemplateCost'),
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
    '/#Action=EstimateTemplateCost',
    describeRoute({
      operationId: 'POST_EstimateTemplateCost',
      description:
        'Returns the estimated monthly cost of a template. The return value is an Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EstimateTemplateCostOutputSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('EstimateTemplateCost'), Version: z.literal('2010-05-15') }),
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
