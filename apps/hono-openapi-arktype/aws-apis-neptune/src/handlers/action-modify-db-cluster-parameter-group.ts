import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        DBClusterParameterGroupName: 'string',
        Parameters: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'ParameterName?': type(StringSchema).and(
                  type('unknown').describe('Specifies the name of the parameter.'),
                ),
                'ParameterValue?': type(StringSchema).and(
                  type('unknown').describe('Specifies the value of the parameter.'),
                ),
                'Description?': type(StringSchema).and(
                  type('unknown').describe('Provides a description of the parameter.'),
                ),
                'Source?': type(StringSchema).and(
                  type('unknown').describe('Indicates the source of the parameter value.'),
                ),
                'ApplyType?': type(StringSchema).and(
                  type('unknown').describe('Specifies the engine specific parameters type.'),
                ),
                'DataType?': type(StringSchema).and(
                  type('unknown').describe('Specifies the valid data type for the parameter.'),
                ),
                'AllowedValues?': type(StringSchema).and(
                  type('unknown').describe(
                    'Specifies the valid range of values for the parameter.',
                  ),
                ),
                'IsModifiable?': type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    ' Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
                  ),
                ),
                'MinimumEngineVersion?': type(StringSchema).and(
                  type('unknown').describe(
                    'The earliest engine version to which the parameter can apply.',
                  ),
                ),
                'ApplyMethod?': type(ApplyMethodSchema).and(
                  type('unknown').describe('Indicates when to apply parameter updates.'),
                ),
              }).describe('Specifies a parameter.'),
            ).and('unknown'),
          ).array(),
        ),
        Action: "'ModifyDBClusterParameterGroup'",
        Version: "'2014-10-31'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
      type({ Action: "'ModifyDBClusterParameterGroup'", Version: "'2014-10-31'" }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
