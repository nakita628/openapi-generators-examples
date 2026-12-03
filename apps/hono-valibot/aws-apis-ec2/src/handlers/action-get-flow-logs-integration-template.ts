import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AthenaIntegrationSchema } from '../components'

export const actionGetFlowLogsIntegrationTemplateHandler = new Hono()
  .get(
    '/#Action=GetFlowLogsIntegrationTemplate',
    sValidator(
      'query',
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        FlowLogId: v.string(),
        ConfigDeliveryS3DestinationArn: v.string(),
        IntegrateService: v.pipe(
          v.partial(
            v.object({
              AthenaIntegrations: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.intersect([AthenaIntegrationSchema, v.any()])),
                  v.minLength(1),
                  v.maxLength(10),
                ),
                v.pipe(
                  v.any(),
                  v.description('Information about the integration with Amazon Athena.'),
                ),
              ]),
            }),
          ),
          v.description('Describes service integrations with VPC Flow logs.'),
        ),
        Action: v.literal('GetFlowLogsIntegrationTemplate'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=GetFlowLogsIntegrationTemplate',
    sValidator(
      'query',
      v.object({
        Action: v.literal('GetFlowLogsIntegrationTemplate'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
