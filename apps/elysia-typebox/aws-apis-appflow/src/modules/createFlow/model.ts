import { t, type UnwrapSchema } from 'elysia'
import {
  ApiVersionSchema,
  ConnectorProfileNameSchema,
  ConnectorTypeSchema,
  DestinationFlowConfigSchema,
  GlueDataCatalogConfigSchema,
  IncrementalPullConfigSchema,
  SourceConnectorPropertiesSchema,
  TagValueSchema,
  TaskSchema,
  TriggerPropertiesSchema,
  TriggerTypeSchema,
} from '../../components/schemas'

export const CreateFlowModel = {
  CreateFlowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFlowBody: t.Object({
    flowName: t.String({
      pattern: '[a-zA-Z0-9][\\w!@#.-]+',
      maxLength: 256,
      description:
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
    }),
    description: t.Optional(
      t.String({
        pattern: '[\\w!@#\\-.?,\\s]*',
        maxLength: 2048,
        description: ' A description of the flow you want to create. ',
      }),
    ),
    kmsArn: t.Optional(
      t.String({
        pattern: 'arn:aws:kms:.*:[0-9]+:.*',
        minLength: 20,
        maxLength: 2048,
        description:
          " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
      }),
    ),
    triggerConfig: t.Object(
      {
        triggerType: t.Optional(t.Intersect([TriggerTypeSchema, t.Unknown()])),
        triggerProperties: t.Optional(t.Intersect([TriggerPropertiesSchema, t.Unknown()])),
      },
      {
        description:
          ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
      },
    ),
    sourceFlowConfig: t.Object(
      {
        connectorType: t.Optional(t.Intersect([ConnectorTypeSchema, t.Unknown()])),
        apiVersion: t.Optional(t.Intersect([ApiVersionSchema, t.Unknown()])),
        connectorProfileName: t.Optional(t.Intersect([ConnectorProfileNameSchema, t.Unknown()])),
        sourceConnectorProperties: t.Optional(
          t.Intersect([SourceConnectorPropertiesSchema, t.Unknown()]),
        ),
        incrementalPullConfig: t.Optional(t.Intersect([IncrementalPullConfigSchema, t.Unknown()])),
      },
      {
        description:
          ' Contains information about the configuration of the source connector used in the flow. ',
      },
    ),
    destinationFlowConfigList: t.Array(DestinationFlowConfigSchema, {
      description:
        ' The configuration that controls how Amazon AppFlow places data in the destination connector. ',
    }),
    tasks: t.Array(TaskSchema, {
      description:
        ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description: ' The tags used to organize, track, or control access for your flow. ',
      }),
    ),
    metadataCatalogConfig: t.Optional(
      t.Object(
        { glueDataCatalog: t.Optional(t.Intersect([GlueDataCatalogConfigSchema, t.Unknown()])) },
        {
          description:
            'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
        },
      ),
    ),
    clientToken: t.Optional(
      t.String({
        pattern: '[ -~]+',
        minLength: 1,
        maxLength: 256,
        description:
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateFlow</code>. The token is active for 8 hours.</p>",
      }),
    ),
  }),
} as const

export type CreateFlowModel = {
  [k in keyof typeof CreateFlowModel]: UnwrapSchema<(typeof CreateFlowModel)[k]>
}
