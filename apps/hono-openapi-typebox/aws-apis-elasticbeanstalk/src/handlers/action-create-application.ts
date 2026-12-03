import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApplicationDescriptionMessageSchema,
  StringSchema,
  TagSchema,
  TooManyApplicationsExceptionSchema,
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

export const actionCreateApplicationHandler = new Hono()
  .get(
    '/#Action=CreateApplication',
    describeRoute({
      operationId: 'GET_CreateApplication',
      description:
        'Creates an application that has one configuration template named <code>default</code> and no application versions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApplicationDescriptionMessageSchema)),
            },
          },
        },
        '480': {
          description: 'TooManyApplicationsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyApplicationsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ApplicationName: Type.String({ minLength: 1, maxLength: 100 }),
          Description: Type.Optional(Type.String({ maxLength: 200 })),
          ResourceLifecycleConfig: Type.Optional(
            Type.Object(
              {
                ServiceRole: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
                    }),
                  ]),
                ),
                VersionLifecycleConfig: Type.Optional(
                  Type.Intersect([
                    Type.Object(
                      {
                        MaxCountRule: Type.Optional(
                          Type.Intersect([
                            Type.Object(
                              {
                                Enabled: Type.Intersect([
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
                                      'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
                                  }),
                                ]),
                                MaxCount: Type.Optional(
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
                                    Type.Any({
                                      description:
                                        'Specify the maximum number of application versions to retain.',
                                    }),
                                  ]),
                                ),
                                DeleteSourceFromS3: Type.Optional(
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
                                        "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
                                    }),
                                  ]),
                                ),
                              },
                              {
                                description:
                                  'A lifecycle rule that deletes the oldest application version when the maximum count is exceeded.',
                              },
                            ),
                            Type.Any({
                              description:
                                'Specify a max count rule to restrict the number of application versions that are retained for an application.',
                            }),
                          ]),
                        ),
                        MaxAgeRule: Type.Optional(
                          Type.Intersect([
                            Type.Object(
                              {
                                Enabled: Type.Intersect([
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
                                      'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
                                  }),
                                ]),
                                MaxAgeInDays: Type.Optional(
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
                                    Type.Any({
                                      description:
                                        'Specify the number of days to retain an application versions.',
                                    }),
                                  ]),
                                ),
                                DeleteSourceFromS3: Type.Optional(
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
                                        "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
                                    }),
                                  ]),
                                ),
                              },
                              {
                                description:
                                  'A lifecycle rule that deletes application versions after the specified number of days.',
                              },
                            ),
                            Type.Any({
                              description:
                                'Specify a max age rule to restrict the length of time that application versions are retained for an application.',
                            }),
                          ]),
                        ),
                      },
                      {
                        description:
                          "<p>The application version lifecycle settings for an application. Defines the rules that Elastic Beanstalk applies to an application's versions in order to avoid hitting the per-region limit for application versions.</p> <p>When Elastic Beanstalk deletes an application version from its database, you can no longer deploy that version to an environment. The source bundle remains in S3 unless you configure the rule to delete it.</p>",
                      },
                    ),
                    Type.Any({
                      description: 'Defines lifecycle settings for application versions.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
              },
            ),
          ),
          Tags: Type.Optional(Type.Array(TagSchema)),
          Action: Type.Literal('CreateApplication'),
          Version: Type.Literal('2010-12-01'),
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
    '/#Action=CreateApplication',
    describeRoute({
      operationId: 'POST_CreateApplication',
      description:
        'Creates an application that has one configuration template named <code>default</code> and no application versions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApplicationDescriptionMessageSchema)),
            },
          },
        },
        '480': {
          description: 'TooManyApplicationsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyApplicationsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateApplication'),
          Version: Type.Literal('2010-12-01'),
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
