import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DBParameterGroupNotFoundFaultSchema,
  StringSchema,
  InvalidDBParameterGroupStateFaultSchema,
  DBClusterParameterGroupNameMessageSchema,
  ApplyMethodSchema,
} from '../components'

export const actionResetDbClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=ResetDBClusterParameterGroup',
    describeRoute({
      operationId: 'GET_ResetDBClusterParameterGroup',
      description:
        '<p> Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB cluster parameter group, specify the <code>DBClusterParameterGroupName</code> and <code>ResetAllParameters</code> parameters.</p> <p> When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <a>RebootDBInstance</a> request. You must call <a>RebootDBInstance</a> for every DB instance in your DB cluster that you want the updated static parameter to apply to.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBClusterParameterGroupNameMessageSchema) } },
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
                              ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
                  })
                  .meta({ description: 'Specifies a parameter.' }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        Action: z.literal('ResetDBClusterParameterGroup'),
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
    '/#Action=ResetDBClusterParameterGroup',
    describeRoute({
      operationId: 'POST_ResetDBClusterParameterGroup',
      description:
        '<p> Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB cluster parameter group, specify the <code>DBClusterParameterGroupName</code> and <code>ResetAllParameters</code> parameters.</p> <p> When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <a>RebootDBInstance</a> request. You must call <a>RebootDBInstance</a> for every DB instance in your DB cluster that you want the updated static parameter to apply to.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBClusterParameterGroupNameMessageSchema) } },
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
        Action: z.literal('ResetDBClusterParameterGroup'),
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
