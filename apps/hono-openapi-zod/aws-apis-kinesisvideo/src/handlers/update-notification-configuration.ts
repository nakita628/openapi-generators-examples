import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  NoDataRetentionExceptionSchema,
  ConfigurationStatusSchema,
  UpdateNotificationConfigurationOutputSchema,
  NotificationDestinationConfigSchema,
} from '../components'

export const updateNotificationConfigurationHandler = new Hono().post(
  '/updateNotificationConfiguration',
  describeRoute({
    operationId: 'UpdateNotificationConfiguration',
    description: 'Updates the notification information for a stream.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateNotificationConfigurationOutputSchema) },
        },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '481': {
        description: 'ClientLimitExceededException',
        content: { 'application/json': { schema: resolver(ClientLimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '485': {
        description: 'NoDataRetentionException',
        content: { 'application/json': { schema: resolver(NoDataRetentionExceptionSchema) } },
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
            'The name of the stream from which to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        })
        .exactOptional(),
      StreamARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        })
        .exactOptional(),
      NotificationConfiguration: z
        .object({
          Status: z
            .intersection(
              ConfigurationStatusSchema,
              z
                .any()
                .meta({
                  description: 'Indicates if a notification configuration is enabled or disabled.',
                }),
            )
            .exactOptional(),
          DestinationConfig: z
            .intersection(
              NotificationDestinationConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'The destination information required to deliver a notification to a customer.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The structure that contains the notification information for the KVS images delivery. If this parameter is null, the configuration will be deleted from the stream.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
