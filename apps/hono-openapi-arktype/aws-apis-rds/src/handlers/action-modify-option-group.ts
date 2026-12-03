import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OptionGroupNotFoundFaultSchema,
  StringSchema,
  InvalidOptionGroupStateFaultSchema,
  ModifyOptionGroupResultSchema,
} from '../components'

export const actionModifyOptionGroupHandler = new Hono()
  .get(
    '/#Action=ModifyOptionGroup',
    describeRoute({
      operationId: 'GET_ModifyOptionGroup',
      description: 'Modifies an existing option group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyOptionGroupResultSchema) } },
        },
        '480': {
          description: 'InvalidOptionGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidOptionGroupStateFaultSchema) } },
        },
        '481': {
          description: 'OptionGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(OptionGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        OptionGroupName: 'string',
        'OptionsToInclude?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                OptionName: type(StringSchema).and(
                  type('unknown').describe('The configuration of options to include in a group.'),
                ),
                'Port?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(type('unknown').describe('The optional port for the option.')),
                'OptionVersion?': type(StringSchema).and(
                  type('unknown').describe('The version for the option.'),
                ),
                'DBSecurityGroupMemberships?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type(StringSchema).and('unknown')).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    'A list of DBSecurityGroupMembership name strings used for this option.',
                  ),
                ),
                'VpcSecurityGroupMemberships?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type(StringSchema).and('unknown')).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    'A list of VpcSecurityGroupMembership name strings used for this option.',
                  ),
                ),
                'OptionSettings?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type(
                        type({
                          'Name?': type(StringSchema).and(
                            type('unknown').describe(
                              'The name of the option that has settings that you can set.',
                            ),
                          ),
                          'Value?': type(StringSchema).and(
                            type('unknown').describe('The current value of the option setting.'),
                          ),
                          'DefaultValue?': type(StringSchema).and(
                            type('unknown').describe('The default value of the option setting.'),
                          ),
                          'Description?': type(StringSchema).and(
                            type('unknown').describe('The description of the option setting.'),
                          ),
                          'ApplyType?': type(StringSchema).and(
                            type('unknown').describe('The DB engine specific parameter type.'),
                          ),
                          'DataType?': type(StringSchema).and(
                            type('unknown').describe('The data type of the option setting.'),
                          ),
                          'AllowedValues?': type(StringSchema).and(
                            type('unknown').describe('The allowed values of the option setting.'),
                          ),
                          'IsModifiable?': type(
                            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                            ),
                          ).and(
                            type('unknown').describe(
                              'A Boolean value that, when true, indicates the option setting can be modified from the default.',
                            ),
                          ),
                          'IsCollection?': type(
                            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                            ),
                          ).and(
                            type('unknown').describe(
                              'Indicates if the option setting is part of a collection.',
                            ),
                          ),
                        }).describe(
                          'Option settings are the actual settings being applied or configured for that option. It is used when you modify an option group or describe option groups. For example, the NATIVE_NETWORK_ENCRYPTION option has a setting called SQLNET.ENCRYPTION_SERVER that can have several different values.',
                        ),
                      ).and('unknown'),
                    ).array(),
                  ),
                ).and(
                  type('unknown').describe('The option settings to include in an option group.'),
                ),
              }).describe('A list of all available options'),
            ).and('unknown'),
          ).array(),
        ),
        'OptionsToRemove?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ModifyOptionGroup'",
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
    '/#Action=ModifyOptionGroup',
    describeRoute({
      operationId: 'POST_ModifyOptionGroup',
      description: 'Modifies an existing option group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyOptionGroupResultSchema) } },
        },
        '480': {
          description: 'InvalidOptionGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidOptionGroupStateFaultSchema) } },
        },
        '481': {
          description: 'OptionGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(OptionGroupNotFoundFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyOptionGroup'", Version: "'2014-10-31'" })),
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
