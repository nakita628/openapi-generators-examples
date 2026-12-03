import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema, ApplyMethodSchema } from '../components'

export const actionResetDbClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=ResetDBClusterParameterGroup',
    sValidator(
      'query',
      z.object({
        DBClusterParameterGroupName: z.string(),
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
                        z.any().meta({ description: 'Specifies the name of the parameter.' }),
                      )
                      .exactOptional(),
                    ParameterValue: z
                      .intersection(
                        StringSchema,
                        z.any().meta({ description: 'Specifies the value of the parameter.' }),
                      )
                      .exactOptional(),
                    Description: z
                      .intersection(
                        StringSchema,
                        z.any().meta({ description: 'Provides a description of the parameter.' }),
                      )
                      .exactOptional(),
                    Source: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({ description: 'Indicates the source of the parameter value.' }),
                      )
                      .exactOptional(),
                    ApplyType: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({ description: 'Specifies the engine specific parameters type.' }),
                      )
                      .exactOptional(),
                    DataType: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description: 'Specifies the valid data type for the parameter.',
                          }),
                      )
                      .exactOptional(),
                    AllowedValues: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description: 'Specifies the valid range of values for the parameter.',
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
                              'Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
                    ApplyMethod: z
                      .intersection(
                        ApplyMethodSchema,
                        z.any().meta({ description: 'Indicates when to apply parameter updates.' }),
                      )
                      .exactOptional(),
                    SupportedEngineModes: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(StringSchema),
                        ),
                        z.any().meta({ description: 'The valid DB engine modes.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      '<p>This data type is used as a request parameter in the <code>ModifyDBParameterGroup</code> and <code>ResetDBParameterGroup</code> actions.</p> <p>This data type is used as a response element in the <code>DescribeEngineDefaultParameters</code> and <code>DescribeDBParameters</code> actions.</p>',
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        Action: z.literal('ResetDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=ResetDBClusterParameterGroup',
    sValidator(
      'query',
      z.object({
        Action: z.literal('ResetDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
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
