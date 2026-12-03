import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        OptionGroupName: z.string(),
        OptionsToInclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    OptionName: z.intersection(
                      StringSchema,
                      z
                        .any()
                        .meta({
                          description: 'The configuration of options to include in a group.',
                        }),
                    ),
                    Port: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        z.any().meta({ description: 'The optional port for the option.' }),
                      )
                      .exactOptional(),
                    OptionVersion: z
                      .intersection(
                        StringSchema,
                        z.any().meta({ description: 'The version for the option.' }),
                      )
                      .exactOptional(),
                    DBSecurityGroupMemberships: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(StringSchema, z.any())),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              'A list of DBSecurityGroupMembership name strings used for this option.',
                          }),
                      )
                      .exactOptional(),
                    VpcSecurityGroupMemberships: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(StringSchema, z.any())),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              'A list of VpcSecurityGroupMembership name strings used for this option.',
                          }),
                      )
                      .exactOptional(),
                    OptionSettings: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.intersection(
                              z
                                .object({
                                  Name: z
                                    .intersection(
                                      StringSchema,
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            'The name of the option that has settings that you can set.',
                                        }),
                                    )
                                    .exactOptional(),
                                  Value: z
                                    .intersection(
                                      StringSchema,
                                      z
                                        .any()
                                        .meta({
                                          description: 'The current value of the option setting.',
                                        }),
                                    )
                                    .exactOptional(),
                                  DefaultValue: z
                                    .intersection(
                                      StringSchema,
                                      z
                                        .any()
                                        .meta({
                                          description: 'The default value of the option setting.',
                                        }),
                                    )
                                    .exactOptional(),
                                  Description: z
                                    .intersection(
                                      StringSchema,
                                      z
                                        .any()
                                        .meta({
                                          description: 'The description of the option setting.',
                                        }),
                                    )
                                    .exactOptional(),
                                  ApplyType: z
                                    .intersection(
                                      StringSchema,
                                      z
                                        .any()
                                        .meta({
                                          description: 'The DB engine specific parameter type.',
                                        }),
                                    )
                                    .exactOptional(),
                                  DataType: z
                                    .intersection(
                                      StringSchema,
                                      z
                                        .any()
                                        .meta({
                                          description: 'The data type of the option setting.',
                                        }),
                                    )
                                    .exactOptional(),
                                  AllowedValues: z
                                    .intersection(
                                      StringSchema,
                                      z
                                        .any()
                                        .meta({
                                          description: 'The allowed values of the option setting.',
                                        }),
                                    )
                                    .exactOptional(),
                                  IsModifiable: z
                                    .intersection(
                                      z.stringbool(),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            'A Boolean value that, when true, indicates the option setting can be modified from the default.',
                                        }),
                                    )
                                    .exactOptional(),
                                  IsCollection: z
                                    .intersection(
                                      z.stringbool(),
                                      z
                                        .any()
                                        .meta({
                                          description:
                                            'Indicates if the option setting is part of a collection.',
                                        }),
                                    )
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'Option settings are the actual settings being applied or configured for that option. It is used when you modify an option group or describe option groups. For example, the NATIVE_NETWORK_ENCRYPTION option has a setting called SQLNET.ENCRYPTION_SERVER that can have several different values.',
                                }),
                              z.any(),
                            ),
                          ),
                        ),
                        z
                          .any()
                          .meta({
                            description: 'The option settings to include in an option group.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'A list of all available options' }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        OptionsToRemove: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        ApplyImmediately: z.stringbool().exactOptional(),
        Action: z.literal('ModifyOptionGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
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
    validator(
      'query',
      z.object({ Action: z.literal('ModifyOptionGroup'), Version: z.literal('2014-10-31') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
