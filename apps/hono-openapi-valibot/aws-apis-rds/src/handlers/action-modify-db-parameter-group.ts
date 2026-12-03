import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DBParameterGroupName: v.string(),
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
                          'Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
                    SupportedEngineModes: v.intersect([
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(StringSchema),
                      ),
                      v.pipe(v.any(), v.description('The valid DB engine modes.')),
                    ]),
                  }),
                ),
                v.description(
                  '<p>This data type is used as a request parameter in the <code>ModifyDBParameterGroup</code> and <code>ResetDBParameterGroup</code> actions.</p> <p>This data type is used as a response element in the <code>DescribeEngineDefaultParameters</code> and <code>DescribeDBParameters</code> actions.</p>',
                ),
              ),
              v.any(),
            ]),
          ),
        ),
        Action: v.literal('ModifyDBParameterGroup'),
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
    validator(
      'query',
      v.object({ Action: v.literal('ModifyDBParameterGroup'), Version: v.literal('2014-10-31') }),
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
