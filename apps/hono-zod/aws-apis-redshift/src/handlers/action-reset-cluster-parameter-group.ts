import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema, ParameterApplyTypeSchema } from '../components'

export const actionResetClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=ResetClusterParameterGroup',
    sValidator(
      'query',
      z.object({
        ParameterGroupName: z.string().max(2147483647),
        ResetAllParameters: z.stringbool().exactOptional(),
        Parameters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    ParameterName: z
                      .intersection(
                        StringSchema,
                        z.any().meta({ description: 'The name of the parameter.' }),
                      )
                      .exactOptional(),
                    ParameterValue: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'The value of the parameter. If <code>ParameterName</code> is <code>wlm_json_configuration</code>, then the maximum size of <code>ParameterValue</code> is 8000 characters.',
                          }),
                      )
                      .exactOptional(),
                    Description: z
                      .intersection(
                        StringSchema,
                        z.any().meta({ description: 'A description of the parameter.' }),
                      )
                      .exactOptional(),
                    Source: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'The source of the parameter value, such as "engine-default" or "user".',
                          }),
                      )
                      .exactOptional(),
                    DataType: z
                      .intersection(
                        StringSchema,
                        z.any().meta({ description: 'The data type of the parameter.' }),
                      )
                      .exactOptional(),
                    AllowedValues: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({ description: 'The valid range of values for the parameter.' }),
                      )
                      .exactOptional(),
                    ApplyType: z
                      .intersection(
                        ParameterApplyTypeSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'Specifies how to apply the WLM configuration parameter. Some properties can be applied dynamically, while other properties require that any associated clusters be rebooted for the configuration changes to be applied. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
                          }),
                      )
                      .exactOptional(),
                    IsModifiable: z
                      .intersection(
                        z.stringbool(),
                        z
                          .any()
                          .meta({
                            description:
                              'If <code>true</code>, the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
                          }),
                      )
                      .exactOptional(),
                    MinimumEngineVersion: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'The earliest engine version to which the parameter can apply.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Describes a parameter in a cluster parameter group.' }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        Action: z.literal('ResetClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
    sValidator(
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
    '/#Action=ResetClusterParameterGroup',
    sValidator(
      'query',
      z.object({
        Action: z.literal('ResetClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
    sValidator(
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
