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
      v.object({
        DBClusterParameterGroupName: v.string(),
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
                        v.pipe(
                          v.any(),
                          v.description('Indicates when to apply parameter updates.'),
                        ),
                      ]),
                    }),
                  ),
                  v.description('Specifies a parameter.'),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        Action: v.literal('ResetDBClusterParameterGroup'),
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
      v.object({
        Action: v.literal('ResetDBClusterParameterGroup'),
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
