import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  StringSchema,
  ClusterParameterGroupNotFoundFaultSchema,
  InvalidClusterParameterGroupStateFaultSchema,
  ClusterParameterGroupNameMessageSchema,
  ParameterApplyTypeSchema,
} from '../components'

export const actionResetClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=ResetClusterParameterGroup',
    describeRoute({
      operationId: 'GET_ResetClusterParameterGroup',
      description:
        'Sets one or more parameters of the specified parameter group to their default values and sets the source values of the parameters to "engine-default". To reset the entire parameter group specify the <i>ResetAllParameters</i> parameter. For parameter changes to take effect you must reboot any associated clusters. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ClusterParameterGroupNameMessageSchema) } },
        },
        '480': {
          description: 'InvalidClusterParameterGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterParameterGroupStateFaultSchema) },
          },
        },
        '481': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterParameterGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ParameterGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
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
                        v.pipe(v.any(), v.description('The name of the parameter.')),
                      ]),
                      ParameterValue: v.intersect([
                        StringSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The value of the parameter. If <code>ParameterName</code> is <code>wlm_json_configuration</code>, then the maximum size of <code>ParameterValue</code> is 8000 characters.',
                          ),
                        ),
                      ]),
                      Description: v.intersect([
                        StringSchema,
                        v.pipe(v.any(), v.description('A description of the parameter.')),
                      ]),
                      Source: v.intersect([
                        StringSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The source of the parameter value, such as "engine-default" or "user".',
                          ),
                        ),
                      ]),
                      DataType: v.intersect([
                        StringSchema,
                        v.pipe(v.any(), v.description('The data type of the parameter.')),
                      ]),
                      AllowedValues: v.intersect([
                        StringSchema,
                        v.pipe(
                          v.any(),
                          v.description('The valid range of values for the parameter.'),
                        ),
                      ]),
                      ApplyType: v.intersect([
                        ParameterApplyTypeSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'Specifies how to apply the WLM configuration parameter. Some properties can be applied dynamically, while other properties require that any associated clusters be rebooted for the configuration changes to be applied. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
                          ),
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
                            'If <code>true</code>, the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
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
                    }),
                  ),
                  v.description('Describes a parameter in a cluster parameter group.'),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        Action: v.literal('ResetClusterParameterGroup'),
        Version: v.literal('2012-12-01'),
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
    '/#Action=ResetClusterParameterGroup',
    describeRoute({
      operationId: 'POST_ResetClusterParameterGroup',
      description:
        'Sets one or more parameters of the specified parameter group to their default values and sets the source values of the parameters to "engine-default". To reset the entire parameter group specify the <i>ResetAllParameters</i> parameter. For parameter changes to take effect you must reboot any associated clusters. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ClusterParameterGroupNameMessageSchema) } },
        },
        '480': {
          description: 'InvalidClusterParameterGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterParameterGroupStateFaultSchema) },
          },
        },
        '481': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterParameterGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('ResetClusterParameterGroup'),
        Version: v.literal('2012-12-01'),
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
