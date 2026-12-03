import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StringSchema,
  ClusterParameterGroupNotFoundFaultSchema,
  InvalidClusterParameterGroupStateFaultSchema,
  ClusterParameterGroupNameMessageSchema,
  ParameterApplyTypeSchema,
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
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterParameterGroupNameMessageSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidClusterParameterGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidClusterParameterGroupStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterParameterGroupNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    '/#Action=ResetClusterParameterGroup',
    describeRoute({
      operationId: 'POST_ResetClusterParameterGroup',
      description:
        'Sets one or more parameters of the specified parameter group to their default values and sets the source values of the parameters to "engine-default". To reset the entire parameter group specify the <i>ResetAllParameters</i> parameter. For parameter changes to take effect you must reboot any associated clusters. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterParameterGroupNameMessageSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidClusterParameterGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidClusterParameterGroupStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterParameterGroupNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ResetClusterParameterGroup'),
          Version: Type.Literal('2012-12-01'),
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
