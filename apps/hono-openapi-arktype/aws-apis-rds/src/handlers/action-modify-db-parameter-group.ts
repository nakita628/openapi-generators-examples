import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DBParameterGroupNotFoundFaultSchema,
  StringSchema,
  InvalidDBParameterGroupStateFaultSchema,
  DBParameterGroupNameMessageSchema,
  ApplyMethodSchema,
} from '../components'

export const actionModifyDbParameterGroupHandler = new Hono()
  .get(
    '/#Action=ModifyDBParameterGroup',
    describeRoute({
      operationId: 'GET_ModifyDBParameterGroup',
      description:
        '<p>Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <important> <p>After you modify a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon RDS to fully complete the modify action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the <a href="https://console.aws.amazon.com/rds/">Amazon RDS console</a> or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNameMessageSchema) } },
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
        DBParameterGroupName: 'string',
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
                    'Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
                'SupportedEngineModes?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(StringSchema).array(),
                  ),
                ).and(type('unknown').describe('The valid DB engine modes.')),
              }).describe(
                '<p>This data type is used as a request parameter in the <code>ModifyDBParameterGroup</code> and <code>ResetDBParameterGroup</code> actions.</p> <p>This data type is used as a response element in the <code>DescribeEngineDefaultParameters</code> and <code>DescribeDBParameters</code> actions.</p>',
              ),
            ).and('unknown'),
          ).array(),
        ),
        Action: "'ModifyDBParameterGroup'",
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
    '/#Action=ModifyDBParameterGroup',
    describeRoute({
      operationId: 'POST_ModifyDBParameterGroup',
      description:
        '<p>Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <important> <p>After you modify a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon RDS to fully complete the modify action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the <a href="https://console.aws.amazon.com/rds/">Amazon RDS console</a> or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNameMessageSchema) } },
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
    validator('query', type({ Action: "'ModifyDBParameterGroup'", Version: "'2014-10-31'" })),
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
