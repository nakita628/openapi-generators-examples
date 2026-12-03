import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema, ParameterApplyTypeSchema } from '../components'

export const actionResetClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=ResetClusterParameterGroup',
    tbValidator(
      'query',
      Type.Object({
        ParameterGroupName: Type.String({ maxLength: 2147483647 }),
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
                      Type.Any({ description: 'The name of the parameter.' }),
                    ]),
                  ),
                  ParameterValue: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({
                        description:
                          'The value of the parameter. If <code>ParameterName</code> is <code>wlm_json_configuration</code>, then the maximum size of <code>ParameterValue</code> is 8000 characters.',
                      }),
                    ]),
                  ),
                  Description: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({ description: 'A description of the parameter.' }),
                    ]),
                  ),
                  Source: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({
                        description:
                          'The source of the parameter value, such as "engine-default" or "user".',
                      }),
                    ]),
                  ),
                  DataType: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({ description: 'The data type of the parameter.' }),
                    ]),
                  ),
                  AllowedValues: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({ description: 'The valid range of values for the parameter.' }),
                    ]),
                  ),
                  ApplyType: Type.Optional(
                    Type.Intersect([
                      ParameterApplyTypeSchema,
                      Type.Any({
                        description:
                          'Specifies how to apply the WLM configuration parameter. Some properties can be applied dynamically, while other properties require that any associated clusters be rebooted for the configuration changes to be applied. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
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
                          'If <code>true</code>, the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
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
                },
                { description: 'Describes a parameter in a cluster parameter group.' },
              ),
              Type.Any(),
            ]),
          ),
        ),
        Action: Type.Literal('ResetClusterParameterGroup'),
        Version: Type.Literal('2012-12-01'),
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
    '/#Action=ResetClusterParameterGroup',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ResetClusterParameterGroup'),
        Version: Type.Literal('2012-12-01'),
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
