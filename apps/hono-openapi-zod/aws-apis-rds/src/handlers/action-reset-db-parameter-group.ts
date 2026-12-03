import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DBParameterGroupNotFoundFaultSchema,
  StringSchema,
  InvalidDBParameterGroupStateFaultSchema,
  DBParameterGroupNameMessageSchema,
  ApplyMethodSchema,
} from '../components'

export const actionResetDbParameterGroupHandler = new Hono()
  .get(
    '/#Action=ResetDBParameterGroup',
    describeRoute({
      operationId: 'GET_ResetDBParameterGroup',
      description:
        'Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB parameter group, specify the <code>DBParameterGroup</code> name and <code>ResetAllParameters</code> parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <code>RebootDBInstance</code> request.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNameMessageSchema) } },
        },
        '480': {
          description: 'InvalidDBParameterGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBParameterGroupStateFaultSchema) } },
        },
        '481': {
          description: 'DBParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DBParameterGroupName: z.string(),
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
        Action: z.literal('ResetDBParameterGroup'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=ResetDBParameterGroup',
    describeRoute({
      operationId: 'POST_ResetDBParameterGroup',
      description:
        'Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB parameter group, specify the <code>DBParameterGroup</code> name and <code>ResetAllParameters</code> parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <code>RebootDBInstance</code> request.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNameMessageSchema) } },
        },
        '480': {
          description: 'InvalidDBParameterGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBParameterGroupStateFaultSchema) } },
        },
        '481': {
          description: 'DBParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ResetDBParameterGroup'), Version: z.literal('2014-10-31') }),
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
