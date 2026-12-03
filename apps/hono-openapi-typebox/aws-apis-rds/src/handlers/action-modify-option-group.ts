import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OptionGroupNotFoundFaultSchema,
  StringSchema,
  InvalidOptionGroupStateFaultSchema,
  ModifyOptionGroupResultSchema,
  VpcSecurityGroupIdListSchema,
  DBSecurityGroupNameListSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const actionModifyOptionGroupHandler = new Hono()
  .get(
    '/#Action=ModifyOptionGroup',
    describeRoute({
      operationId: 'GET_ModifyOptionGroup',
      description: 'Modifies an existing option group.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ModifyOptionGroupResultSchema)) },
          },
        },
        '480': {
          description: 'InvalidOptionGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidOptionGroupStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'OptionGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(OptionGroupNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          OptionGroupName: Type.String(),
          OptionsToInclude: Type.Optional(
            Type.Array(
              Type.Intersect([
                Type.Object(
                  {
                    OptionName: Type.Intersect([
                      StringSchema,
                      Type.Any({
                        description: 'The configuration of options to include in a group.',
                      }),
                    ]),
                    Port: Type.Optional(
                      Type.Intersect([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Any({ description: 'The optional port for the option.' }),
                      ]),
                    ),
                    OptionVersion: Type.Optional(
                      Type.Intersect([
                        StringSchema,
                        Type.Any({ description: 'The version for the option.' }),
                      ]),
                    ),
                    DBSecurityGroupMemberships: Type.Optional(
                      Type.Intersect([
                        DBSecurityGroupNameListSchema,
                        Type.Any({
                          description:
                            'A list of DBSecurityGroupMembership name strings used for this option.',
                        }),
                      ]),
                    ),
                    VpcSecurityGroupMemberships: Type.Optional(
                      Type.Intersect([
                        VpcSecurityGroupIdListSchema,
                        Type.Any({
                          description:
                            'A list of VpcSecurityGroupMembership name strings used for this option.',
                        }),
                      ]),
                    ),
                    OptionSettings: Type.Optional(
                      Type.Intersect([
                        Type.Array(
                          Type.Intersect([
                            Type.Object(
                              {
                                Name: Type.Optional(
                                  Type.Intersect([
                                    StringSchema,
                                    Type.Any({
                                      description:
                                        'The name of the option that has settings that you can set.',
                                    }),
                                  ]),
                                ),
                                Value: Type.Optional(
                                  Type.Intersect([
                                    StringSchema,
                                    Type.Any({
                                      description: 'The current value of the option setting.',
                                    }),
                                  ]),
                                ),
                                DefaultValue: Type.Optional(
                                  Type.Intersect([
                                    StringSchema,
                                    Type.Any({
                                      description: 'The default value of the option setting.',
                                    }),
                                  ]),
                                ),
                                Description: Type.Optional(
                                  Type.Intersect([
                                    StringSchema,
                                    Type.Any({
                                      description: 'The description of the option setting.',
                                    }),
                                  ]),
                                ),
                                ApplyType: Type.Optional(
                                  Type.Intersect([
                                    StringSchema,
                                    Type.Any({
                                      description: 'The DB engine specific parameter type.',
                                    }),
                                  ]),
                                ),
                                DataType: Type.Optional(
                                  Type.Intersect([
                                    StringSchema,
                                    Type.Any({
                                      description: 'The data type of the option setting.',
                                    }),
                                  ]),
                                ),
                                AllowedValues: Type.Optional(
                                  Type.Intersect([
                                    StringSchema,
                                    Type.Any({
                                      description: 'The allowed values of the option setting.',
                                    }),
                                  ]),
                                ),
                                IsModifiable: Type.Optional(
                                  Type.Intersect([
                                    Codec(
                                      Type.String({
                                        pattern:
                                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                      }),
                                    )
                                      .Decode((value) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                      )
                                      .Encode((value) => (value ? 'true' : 'false')),
                                    Type.Any({
                                      description:
                                        'A Boolean value that, when true, indicates the option setting can be modified from the default.',
                                    }),
                                  ]),
                                ),
                                IsCollection: Type.Optional(
                                  Type.Intersect([
                                    Codec(
                                      Type.String({
                                        pattern:
                                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                      }),
                                    )
                                      .Decode((value) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                      )
                                      .Encode((value) => (value ? 'true' : 'false')),
                                    Type.Any({
                                      description:
                                        'Indicates if the option setting is part of a collection.',
                                    }),
                                  ]),
                                ),
                              },
                              {
                                description:
                                  'Option settings are the actual settings being applied or configured for that option. It is used when you modify an option group or describe option groups. For example, the NATIVE_NETWORK_ENCRYPTION option has a setting called SQLNET.ENCRYPTION_SERVER that can have several different values.',
                              },
                            ),
                            Type.Any(),
                          ]),
                        ),
                        Type.Any({
                          description: 'The option settings to include in an option group.',
                        }),
                      ]),
                    ),
                  },
                  { description: 'A list of all available options' },
                ),
                Type.Any(),
              ]),
            ),
          ),
          OptionsToRemove: Type.Optional(Type.Array(StringSchema)),
          ApplyImmediately: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Action: Type.Literal('ModifyOptionGroup'),
          Version: Type.Literal('2014-10-31'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ModifyOptionGroupResultSchema)) },
          },
        },
        '480': {
          description: 'InvalidOptionGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidOptionGroupStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'OptionGroupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(OptionGroupNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyOptionGroup'),
          Version: Type.Literal('2014-10-31'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
