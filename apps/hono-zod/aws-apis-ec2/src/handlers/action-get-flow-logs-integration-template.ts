import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AthenaIntegrationSchema } from '../components'

export const actionGetFlowLogsIntegrationTemplateHandler = new Hono()
  .get(
    '/#Action=GetFlowLogsIntegrationTemplate',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        FlowLogId: z.string(),
        ConfigDeliveryS3DestinationArn: z.string(),
        IntegrateService: z
          .object({
            AthenaIntegrations: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(AthenaIntegrationSchema, z.any())).min(1).max(10),
                ),
                z
                  .any()
                  .meta({ description: 'Information about the integration with Amazon Athena.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes service integrations with VPC Flow logs.' }),
        Action: z.literal('GetFlowLogsIntegrationTemplate'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=GetFlowLogsIntegrationTemplate',
    sValidator(
      'query',
      z.object({
        Action: z.literal('GetFlowLogsIntegrationTemplate'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
