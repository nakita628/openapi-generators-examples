import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DBClusterParameterGroupName: v.string(),
        Parameters: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    ParameterName: v.intersect([
                      StringSchema,
                      v.pipe(v.any(), v.description('Specifies the name of the parameter.')),
                    ]),
                    ParameterValue: v.intersect([
                      StringSchema,
                      v.pipe(v.any(), v.description('Specifies the value of the parameter.')),
                    ]),
                    Description: v.intersect([
                      StringSchema,
                      v.pipe(v.any(), v.description('Provides a description of the parameter.')),
                    ]),
                    Source: v.intersect([
                      StringSchema,
                      v.pipe(
                        v.any(),
                        v.description('Indicates the source of the parameter value.'),
                      ),
                    ]),
                    ApplyType: v.intersect([
                      StringSchema,
                      v.pipe(
                        v.any(),
                        v.description('Specifies the engine specific parameters type.'),
                      ),
                    ]),
                    DataType: v.intersect([
                      StringSchema,
                      v.pipe(
                        v.any(),
                        v.description('Specifies the valid data type for the parameter.'),
                      ),
                    ]),
                    AllowedValues: v.intersect([
                      StringSchema,
                      v.pipe(
                        v.any(),
                        v.description('Specifies the valid range of values for the parameter.'),
                      ),
                    ]),
                    IsModifiable: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
                        ),
                      ),
                    ]),
                    MinimumEngineVersion: v.intersect([
                      StringSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The earliest engine version to which the parameter can apply.',
                        ),
                      ),
                    ]),
                    ApplyMethod: v.intersect([
                      ApplyMethodSchema,
                      v.pipe(v.any(), v.description('Indicates when to apply parameter updates.')),
                    ]),
                  }),
                ),
                v.description('Specifies a parameter.'),
              ),
              v.any(),
            ]),
          ),
        ),
        Action: v.literal('ModifyDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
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
      v.object({
        Action: v.literal('ModifyDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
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
