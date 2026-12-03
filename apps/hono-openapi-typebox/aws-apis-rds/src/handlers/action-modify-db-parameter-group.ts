import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBParameterGroupNotFoundFaultSchema,
  StringSchema,
  InvalidDBParameterGroupStateFaultSchema,
  DBParameterGroupNameMessageSchema,
  ApplyMethodSchema,
  EngineModeListSchema,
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

export const actionModifyDbParameterGroupHandler = new Hono()
  .get(
    '/#Action=ModifyDBParameterGroup',
    describeRoute({
      operationId: 'GET_ModifyDBParameterGroup',
      description:
        '<p>Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <important> <p>After you modify a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon RDS to fully complete the modify action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the <a href="https://console.aws.amazon.com/rds/">Amazon RDS console</a> or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBParameterGroupNameMessageSchema)) },
          },
        },
        '480': {
          description: 'DBParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidDBParameterGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBParameterGroupStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DBParameterGroupName: Type.String(),
          Parameters: Type.Array(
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
          Action: Type.Literal('ModifyDBParameterGroup'),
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
    '/#Action=ModifyDBParameterGroup',
    describeRoute({
      operationId: 'POST_ModifyDBParameterGroup',
      description:
        '<p>Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <important> <p>After you modify a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon RDS to fully complete the modify action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the <a href="https://console.aws.amazon.com/rds/">Amazon RDS console</a> or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBParameterGroupNameMessageSchema)) },
          },
        },
        '480': {
          description: 'DBParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidDBParameterGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidDBParameterGroupStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyDBParameterGroup'),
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
