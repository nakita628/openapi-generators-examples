import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartEdgeConfigurationUpdateOutputSchema,
  HubDeviceArnSchema,
  RecorderConfigSchema,
  UploaderConfigSchema,
  DeletionConfigSchema,
  NoDataRetentionExceptionSchema,
} from '../components'

export const startEdgeConfigurationUpdateHandler = new Hono().post(
  '/startEdgeConfigurationUpdate',
  describeRoute({
    operationId: 'StartEdgeConfigurationUpdate',
    description:
      '<p>An asynchronous API that updates a stream’s existing edge configuration. The Kinesis Video Stream will sync the stream’s edge configuration with the Edge Agent IoT Greengrass component that runs on an IoT Hub Device, setup at your premise. The time to sync can vary and depends on the connectivity of the Hub Device. The <code>SyncStatus</code> will be updated as the edge configuration is acknowledged, and synced with the Edge Agent. </p> <p>If this API is invoked for the first time, a new edge configuration will be created for the stream, and the sync status will be set to <code>SYNCING</code>. You will have to wait for the sync status to reach a terminal state such as: <code>IN_SYNC</code>, or <code>SYNC_FAILED</code>, before using this API again. If you invoke this API during the syncing process, a <code>ResourceInUseException</code> will be thrown. The connectivity of the stream’s edge configuration and the Edge Agent will be retried for 15 minutes. After 15 minutes, the status will transition into the <code>SYNC_FAILED</code> state.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(StartEdgeConfigurationUpdateOutputSchema) },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ClientLimitExceededException',
        content: { 'application/json': { schema: resolver(ClientLimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '483': {
        description: 'NoDataRetentionException',
        content: { 'application/json': { schema: resolver(NoDataRetentionExceptionSchema) } },
      },
      '484': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '485': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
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
  validator(
    'json',
    z.object({
      StreamName: z
        .string()
        .regex(/[a-zA-Z0-9_.-]+/)
        .min(1)
        .max(256)
        .meta({
          description:
            'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        })
        .exactOptional(),
      StreamARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({
          description:
            ' The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        })
        .exactOptional(),
      EdgeConfig: z
        .object({
          HubDeviceArn: z
            .intersection(
              HubDeviceArnSchema,
              z
                .any()
                .meta({
                  description: 'The "<b>Internet of Things (IoT) Thing</b>" Arn of the stream.',
                }),
            )
            .exactOptional(),
          RecorderConfig: z
            .intersection(
              RecorderConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'The recorder configuration consists of the local <code>MediaSourceConfig</code> details, that are used as credentials to access the local media files streamed on the camera. ',
                }),
            )
            .exactOptional(),
          UploaderConfig: z
            .intersection(
              UploaderConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'The uploader configuration contains the <code>ScheduleExpression</code> details that are used to schedule upload jobs for the recorded media files from the Edge Agent to a Kinesis Video Stream.',
                }),
            )
            .exactOptional(),
          DeletionConfig: z
            .intersection(
              DeletionConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'The deletion configuration is made up of the retention time (<code>EdgeRetentionInHours</code>) and local size configuration (<code>LocalSizeConfig</code>) details that are used to make the deletion.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
