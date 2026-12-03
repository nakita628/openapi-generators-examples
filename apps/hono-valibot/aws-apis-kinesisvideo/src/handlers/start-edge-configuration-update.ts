import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  HubDeviceArnSchema,
  RecorderConfigSchema,
  UploaderConfigSchema,
  DeletionConfigSchema,
} from '../components'

export const startEdgeConfigurationUpdateHandler = new Hono().post(
  '/startEdgeConfigurationUpdate',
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
  sValidator(
    'json',
    v.object({
      StreamName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          ),
        ),
      ),
      StreamARN: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            ' The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          ),
        ),
      ),
      EdgeConfig: v.pipe(
        v.partial(
          v.object({
            HubDeviceArn: v.intersect([
              HubDeviceArnSchema,
              v.pipe(
                v.any(),
                v.description('The "<b>Internet of Things (IoT) Thing</b>" Arn of the stream.'),
              ),
            ]),
            RecorderConfig: v.intersect([
              RecorderConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The recorder configuration consists of the local <code>MediaSourceConfig</code> details, that are used as credentials to access the local media files streamed on the camera. ',
                ),
              ),
            ]),
            UploaderConfig: v.intersect([
              UploaderConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The uploader configuration contains the <code>ScheduleExpression</code> details that are used to schedule upload jobs for the recorded media files from the Edge Agent to a Kinesis Video Stream.',
                ),
              ),
            ]),
            DeletionConfig: v.intersect([
              DeletionConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The deletion configuration is made up of the retention time (<code>EdgeRetentionInHours</code>) and local size configuration (<code>LocalSizeConfig</code>) details that are used to make the deletion.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
