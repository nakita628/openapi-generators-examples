import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema, ApplyMethodSchema, EngineModeListSchema } from '../components'

export const actionResetDbClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=ResetDBClusterParameterGroup',
    tbValidator(
      'query',
      Type.Object({
        DBClusterParameterGroupName: Type.String(),
        ResetAllParameters: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        Parameters: Type.Optional(
          Type.Array(
            Type.Intersect([
              Type.Object(
                {
                  ParameterName: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({ description: 'Specifies the name of the parameter.' }),
                    ]),
                  ),
                  ParameterValue: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({ description: 'Specifies the value of the parameter.' }),
                    ]),
                  ),
                  Description: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({ description: 'Provides a description of the parameter.' }),
                    ]),
                  ),
                  Source: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({ description: 'Indicates the source of the parameter value.' }),
                    ]),
                  ),
                  ApplyType: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({ description: 'Specifies the engine specific parameters type.' }),
                    ]),
                  ),
                  DataType: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({ description: 'Specifies the valid data type for the parameter.' }),
                    ]),
                  ),
                  AllowedValues: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({
                        description: 'Specifies the valid range of values for the parameter.',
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
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                      Type.Any({
                        description:
                          'Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
                      }),
                    ]),
                  ),
                  MinimumEngineVersion: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({
                        description:
                          'The earliest engine version to which the parameter can apply.',
                      }),
                    ]),
                  ),
                  ApplyMethod: Type.Optional(
                    Type.Intersect([
                      ApplyMethodSchema,
                      Type.Any({ description: 'Indicates when to apply parameter updates.' }),
                    ]),
                  ),
                  SupportedEngineModes: Type.Optional(
                    Type.Intersect([
                      EngineModeListSchema,
                      Type.Any({ description: 'The valid DB engine modes.' }),
                    ]),
                  ),
                },
                {
                  description:
                    '<p>This data type is used as a request parameter in the <code>ModifyDBParameterGroup</code> and <code>ResetDBParameterGroup</code> actions.</p> <p>This data type is used as a response element in the <code>DescribeEngineDefaultParameters</code> and <code>DescribeDBParameters</code> actions.</p>',
                },
              ),
              Type.Any(),
            ]),
          ),
        ),
        Action: Type.Literal('ResetDBClusterParameterGroup'),
        Version: Type.Literal('2014-10-31'),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ResetDBClusterParameterGroup',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ResetDBClusterParameterGroup'),
        Version: Type.Literal('2014-10-31'),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
