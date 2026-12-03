import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StringSchema, ApplyMethodSchema } from '../components'

export const actionResetDbParameterGroupHandler = new Hono()
  .get(
    '/#Action=ResetDBParameterGroup',
    sValidator(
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
        Action: "'ResetDBParameterGroup'",
        Version: "'2014-10-31'",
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
    '/#Action=ResetDBParameterGroup',
    sValidator('query', type({ Action: "'ResetDBParameterGroup'", Version: "'2014-10-31'" })),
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
