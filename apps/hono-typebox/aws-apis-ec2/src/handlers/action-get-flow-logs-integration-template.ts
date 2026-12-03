import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AthenaIntegrationsSetSchema } from '../components'

export const actionGetFlowLogsIntegrationTemplateHandler = new Hono()
  .get(
    '/#Action=GetFlowLogsIntegrationTemplate',
    tbValidator(
      'query',
      Type.Object({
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
        FlowLogId: Type.String(),
        ConfigDeliveryS3DestinationArn: Type.String(),
        IntegrateService: Type.Object(
          {
            AthenaIntegrations: Type.Optional(
              Type.Intersect([
                AthenaIntegrationsSetSchema,
                Type.Any({ description: 'Information about the integration with Amazon Athena.' }),
              ]),
            ),
          },
          { description: 'Describes service integrations with VPC Flow logs.' },
        ),
        Action: Type.Literal('GetFlowLogsIntegrationTemplate'),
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
    '/#Action=GetFlowLogsIntegrationTemplate',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('GetFlowLogsIntegrationTemplate'),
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
