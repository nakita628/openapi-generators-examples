import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ParameterKeySchema, ParameterValueSchema } from '../components'

export const actionEstimateTemplateCostHandler = new Hono()
  .get(
    '/#Action=EstimateTemplateCost',
    tbValidator(
      'query',
      Type.Object({
        TemplateBody: Type.Optional(Type.String({ minLength: 1 })),
        TemplateURL: Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        Parameters: Type.Optional(
          Type.Array(
            Type.Object(
              {
                ParameterKey: Type.Optional(
                  Type.Intersect([
                    ParameterKeySchema,
                    Type.Any({
                      description:
                        "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                    }),
                  ]),
                ),
                ParameterValue: Type.Optional(
                  Type.Intersect([
                    ParameterValueSchema,
                    Type.Any({ description: 'The input value associated with the parameter.' }),
                  ]),
                ),
                UsePreviousValue: Type.Optional(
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
                        'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                    }),
                  ]),
                ),
                ResolvedValue: Type.Optional(
                  Type.Intersect([
                    ParameterValueSchema,
                    Type.Any({
                      description:
                        'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                    }),
                  ]),
                ),
              },
              { description: 'The Parameter data type.' },
            ),
          ),
        ),
        Action: Type.Literal('EstimateTemplateCost'),
        Version: Type.Literal('2010-05-15'),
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
    '/#Action=EstimateTemplateCost',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('EstimateTemplateCost'),
        Version: Type.Literal('2010-05-15'),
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
