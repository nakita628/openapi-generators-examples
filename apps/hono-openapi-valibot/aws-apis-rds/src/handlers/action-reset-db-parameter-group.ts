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
      v.object({
        DBParameterGroupName: v.string(),
        ResetAllParameters: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Parameters: v.optional(
          v.pipe(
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
                        v.pipe(
                          v.any(),
                          v.description('Indicates when to apply parameter updates.'),
                        ),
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
        ),
        Action: v.literal('ResetDBParameterGroup'),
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
      v.object({ Action: v.literal('ResetDBParameterGroup'), Version: v.literal('2014-10-31') }),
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
