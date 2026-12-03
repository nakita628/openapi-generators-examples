import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema } from '../components'

export const actionModifyVerifiedAccessInstanceLoggingConfigurationHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessInstanceLoggingConfiguration',
    tbValidator(
      'query',
      Type.Object({
        VerifiedAccessInstanceId: Type.String(),
        AccessLogs: Type.Object(
          {
            S3: Type.Optional(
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
                      Type.Any({ description: 'Indicates whether logging is enabled.' }),
                    ]),
                    BucketName: Type.Optional(
                      Type.Intersect([StringSchema, Type.Any({ description: 'The bucket name.' })]),
                    ),
                    Prefix: Type.Optional(
                      Type.Intersect([
                        StringSchema,
                        Type.Any({ description: 'The bucket prefix.' }),
                      ]),
                    ),
                    BucketOwner: Type.Optional(
                      Type.Intersect([
                        StringSchema,
                        Type.Any({
                          description:
                            'The ID of the Amazon Web Services account that owns the Amazon S3 bucket.',
                        }),
                      ]),
                    ),
                  },
                  { description: 'Options for Amazon S3 as a logging destination.' },
                ),
                Type.Any({ description: 'Sends Verified Access logs to Amazon S3.' }),
              ]),
            ),
            CloudWatchLogs: Type.Optional(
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
                      Type.Any({ description: 'Indicates whether logging is enabled.' }),
                    ]),
                    LogGroup: Type.Optional(
                      Type.Intersect([
                        StringSchema,
                        Type.Any({ description: 'The ID of the CloudWatch Logs log group.' }),
                      ]),
                    ),
                  },
                  { description: 'Options for CloudWatch Logs as a logging destination.' },
                ),
                Type.Any({ description: 'Sends Verified Access logs to CloudWatch Logs.' }),
              ]),
            ),
            KinesisDataFirehose: Type.Optional(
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
                      Type.Any({ description: 'Indicates whether logging is enabled.' }),
                    ]),
                    DeliveryStream: Type.Optional(
                      Type.Intersect([
                        StringSchema,
                        Type.Any({ description: 'The ID of the delivery stream.' }),
                      ]),
                    ),
                  },
                  { description: 'Describes Amazon Kinesis Data Firehose logging options.' },
                ),
                Type.Any({ description: 'Sends Verified Access logs to Kinesis.' }),
              ]),
            ),
          },
          { description: 'Describes the destinations for Verified Access logs.' },
        ),
        DryRun: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ClientToken: Type.Optional(Type.String()),
        Action: Type.Literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
        Version: Type.Literal('2016-11-15'),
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
    '/#Action=ModifyVerifiedAccessInstanceLoggingConfiguration',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
        Version: Type.Literal('2016-11-15'),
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
