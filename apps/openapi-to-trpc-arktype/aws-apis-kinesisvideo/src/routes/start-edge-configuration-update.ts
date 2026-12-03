import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeletionConfigSchema,
  HubDeviceArnSchema,
  RecorderConfigSchema,
  StartEdgeConfigurationUpdateOutputSchema,
  UploaderConfigSchema,
} from '../components'

const t = initTRPC.create()

export const startEdgeConfigurationUpdateRouter = t.router({
  postStartEdgeConfigurationUpdate: t.procedure
    .input(
      type({
        'StreamName?': type('string')
          .and(/[a-zA-Z0-9_.-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          ),
        'StreamARN?': type('string')
          .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            ' The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          ),
        EdgeConfig: type({
          'HubDeviceArn?': type(HubDeviceArnSchema).and(
            type('unknown').describe(
              'The "<b>Internet of Things (IoT) Thing</b>" Arn of the stream.',
            ),
          ),
          'RecorderConfig?': type(RecorderConfigSchema).and(
            type('unknown').describe(
              'The recorder configuration consists of the local <code>MediaSourceConfig</code> details, that are used as credentials to access the local media files streamed on the camera. ',
            ),
          ),
          'UploaderConfig?': type(UploaderConfigSchema).and(
            type('unknown').describe(
              'The uploader configuration contains the <code>ScheduleExpression</code> details that are used to schedule upload jobs for the recorded media files from the Edge Agent to a Kinesis Video Stream.',
            ),
          ),
          'DeletionConfig?': type(DeletionConfigSchema).and(
            type('unknown').describe(
              'The deletion configuration is made up of the retention time (<code>EdgeRetentionInHours</code>) and local size configuration (<code>LocalSizeConfig</code>) details that are used to make the deletion.',
            ),
          ),
        }).describe(
          "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
        ),
      }),
    )
    .output(StartEdgeConfigurationUpdateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
