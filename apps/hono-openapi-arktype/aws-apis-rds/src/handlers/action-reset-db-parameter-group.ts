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
      type({
        DBParameterGroupName: 'string',
        'ResetAllParameters?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'Parameters?': type('unknown').pipe(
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
        Action: "'ResetDBParameterGroup'",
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
    validator('query', type({ Action: "'ResetDBParameterGroup'", Version: "'2014-10-31'" })),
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
