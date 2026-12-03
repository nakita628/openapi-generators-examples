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

export const actionModifyDbClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=ModifyDBClusterParameterGroup',
    describeRoute({
      operationId: 'GET_ModifyDBClusterParameterGroup',
      description:
        '<p> Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot without failover to the DB cluster associated with the parameter group before the change can take effect.</p> </note> <important> <p>After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the Amazon Neptune console or the <a>DescribeDBClusterParameters</a> command to verify that your DB cluster parameter group has been created or modified.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBClusterParameterGroupNameMessageSchema) } },
        },
        '480': {
          description: 'DBParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBParameterGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBParameterGroupStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DBClusterParameterGroupName: z.string(),
        Parameters: z.preprocess(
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
                      z.any().meta({ description: 'Indicates the source of the parameter value.' }),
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
                        .meta({ description: 'Specifies the valid data type for the parameter.' }),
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
        ),
        Action: z.literal('ModifyDBClusterParameterGroup'),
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
    '/#Action=ModifyDBClusterParameterGroup',
    describeRoute({
      operationId: 'POST_ModifyDBClusterParameterGroup',
      description:
        '<p> Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot without failover to the DB cluster associated with the parameter group before the change can take effect.</p> </note> <important> <p>After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the Amazon Neptune console or the <a>DescribeDBClusterParameters</a> command to verify that your DB cluster parameter group has been created or modified.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBClusterParameterGroupNameMessageSchema) } },
        },
        '480': {
          description: 'DBParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBParameterGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBParameterGroupStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyDBClusterParameterGroup'),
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
