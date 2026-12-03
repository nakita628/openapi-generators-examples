import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        OptionGroupName: v.string(),
        OptionsToInclude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.object({
                    OptionName: v.intersect([
                      StringSchema,
                      v.pipe(
                        v.any(),
                        v.description('The configuration of options to include in a group.'),
                      ),
                    ]),
                    Port: v.optional(
                      v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.pipe(v.any(), v.description('The optional port for the option.')),
                      ]),
                    ),
                    OptionVersion: v.optional(
                      v.intersect([
                        StringSchema,
                        v.pipe(v.any(), v.description('The version for the option.')),
                      ]),
                    ),
                    DBSecurityGroupMemberships: v.optional(
                      v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.intersect([StringSchema, v.any()])),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'A list of DBSecurityGroupMembership name strings used for this option.',
                          ),
                        ),
                      ]),
                    ),
                    VpcSecurityGroupMemberships: v.optional(
                      v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.intersect([StringSchema, v.any()])),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'A list of VpcSecurityGroupMembership name strings used for this option.',
                          ),
                        ),
                      ]),
                    ),
                    OptionSettings: v.optional(
                      v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.intersect([
                              v.pipe(
                                v.partial(
                                  v.object({
                                    Name: v.intersect([
                                      StringSchema,
                                      v.pipe(
                                        v.any(),
                                        v.description(
                                          'The name of the option that has settings that you can set.',
                                        ),
                                      ),
                                    ]),
                                    Value: v.intersect([
                                      StringSchema,
                                      v.pipe(
                                        v.any(),
                                        v.description('The current value of the option setting.'),
                                      ),
                                    ]),
                                    DefaultValue: v.intersect([
                                      StringSchema,
                                      v.pipe(
                                        v.any(),
                                        v.description('The default value of the option setting.'),
                                      ),
                                    ]),
                                    Description: v.intersect([
                                      StringSchema,
                                      v.pipe(
                                        v.any(),
                                        v.description('The description of the option setting.'),
                                      ),
                                    ]),
                                    ApplyType: v.intersect([
                                      StringSchema,
                                      v.pipe(
                                        v.any(),
                                        v.description('The DB engine specific parameter type.'),
                                      ),
                                    ]),
                                    DataType: v.intersect([
                                      StringSchema,
                                      v.pipe(
                                        v.any(),
                                        v.description('The data type of the option setting.'),
                                      ),
                                    ]),
                                    AllowedValues: v.intersect([
                                      StringSchema,
                                      v.pipe(
                                        v.any(),
                                        v.description('The allowed values of the option setting.'),
                                      ),
                                    ]),
                                    IsModifiable: v.intersect([
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      v.pipe(
                                        v.any(),
                                        v.description(
                                          'A Boolean value that, when true, indicates the option setting can be modified from the default.',
                                        ),
                                      ),
                                    ]),
                                    IsCollection: v.intersect([
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      v.pipe(
                                        v.any(),
                                        v.description(
                                          'Indicates if the option setting is part of a collection.',
                                        ),
                                      ),
                                    ]),
                                  }),
                                ),
                                v.description(
                                  'Option settings are the actual settings being applied or configured for that option. It is used when you modify an option group or describe option groups. For example, the NATIVE_NETWORK_ENCRYPTION option has a setting called SQLNET.ENCRYPTION_SERVER that can have several different values.',
                                ),
                              ),
                              v.any(),
                            ]),
                          ),
                        ),
                        v.pipe(
                          v.any(),
                          v.description('The option settings to include in an option group.'),
                        ),
                      ]),
                    ),
                  }),
                  v.description('A list of all available options'),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        OptionsToRemove: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        ApplyImmediately: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ModifyOptionGroup'),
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
    validator(
      'query',
      v.object({ Action: v.literal('ModifyOptionGroup'), Version: v.literal('2014-10-31') }),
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
