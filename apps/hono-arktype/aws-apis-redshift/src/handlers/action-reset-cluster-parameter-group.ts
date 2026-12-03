import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StringSchema, ParameterApplyTypeSchema } from '../components'

export const actionResetClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=ResetClusterParameterGroup',
    sValidator(
      'query',
      type({
        ParameterGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ResetAllParameters?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'Parameters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'ParameterName?': type(StringSchema).and(
                  type('unknown').describe('The name of the parameter.'),
                ),
                'ParameterValue?': type(StringSchema).and(
                  type('unknown').describe(
                    'The value of the parameter. If <code>ParameterName</code> is <code>wlm_json_configuration</code>, then the maximum size of <code>ParameterValue</code> is 8000 characters.',
                  ),
                ),
                'Description?': type(StringSchema).and(
                  type('unknown').describe('A description of the parameter.'),
                ),
                'Source?': type(StringSchema).and(
                  type('unknown').describe(
                    'The source of the parameter value, such as "engine-default" or "user".',
                  ),
                ),
                'DataType?': type(StringSchema).and(
                  type('unknown').describe('The data type of the parameter.'),
                ),
                'AllowedValues?': type(StringSchema).and(
                  type('unknown').describe('The valid range of values for the parameter.'),
                ),
                'ApplyType?': type(ParameterApplyTypeSchema).and(
                  type('unknown').describe(
                    'Specifies how to apply the WLM configuration parameter. Some properties can be applied dynamically, while other properties require that any associated clusters be rebooted for the configuration changes to be applied. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
                  ),
                ),
                'IsModifiable?': type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    'If <code>true</code>, the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
                  ),
                ),
                'MinimumEngineVersion?': type(StringSchema).and(
                  type('unknown').describe(
                    'The earliest engine version to which the parameter can apply.',
                  ),
                ),
              }).describe('Describes a parameter in a cluster parameter group.'),
            ).and('unknown'),
          ).array(),
        ),
        Action: "'ResetClusterParameterGroup'",
        Version: "'2012-12-01'",
      }),
    ),
    sValidator(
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
    '/#Action=ResetClusterParameterGroup',
    sValidator('query', type({ Action: "'ResetClusterParameterGroup'", Version: "'2012-12-01'" })),
    sValidator(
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
