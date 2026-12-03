import { t, type UnwrapSchema } from 'elysia'
import {
  AddAttributesActivitySchema,
  ChannelActivitySchema,
  DatastoreActivitySchema,
  DeviceRegistryEnrichActivitySchema,
  DeviceShadowEnrichActivitySchema,
  FilterActivitySchema,
  LambdaActivitySchema,
  MathActivitySchema,
  MessagePayloadSchema,
  RemoveAttributesActivitySchema,
  SelectAttributesActivitySchema,
} from '../../components/schemas'

export const PipelineactivitiesModel = {
  RunPipelineActivityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RunPipelineActivityBody: t.Object({
    pipelineActivity: t.Object(
      {
        channel: t.Optional(t.Intersect([ChannelActivitySchema, t.Unknown()])),
        lambda: t.Optional(t.Intersect([LambdaActivitySchema, t.Unknown()])),
        datastore: t.Optional(t.Intersect([DatastoreActivitySchema, t.Unknown()])),
        addAttributes: t.Optional(t.Intersect([AddAttributesActivitySchema, t.Unknown()])),
        removeAttributes: t.Optional(t.Intersect([RemoveAttributesActivitySchema, t.Unknown()])),
        selectAttributes: t.Optional(t.Intersect([SelectAttributesActivitySchema, t.Unknown()])),
        filter: t.Optional(t.Intersect([FilterActivitySchema, t.Unknown()])),
        math: t.Optional(t.Intersect([MathActivitySchema, t.Unknown()])),
        deviceRegistryEnrich: t.Optional(
          t.Intersect([DeviceRegistryEnrichActivitySchema, t.Unknown()]),
        ),
        deviceShadowEnrich: t.Optional(
          t.Intersect([DeviceShadowEnrichActivitySchema, t.Unknown()]),
        ),
      },
      { description: 'An activity that performs a transformation on a message.' },
    ),
    payloads: t.Array(MessagePayloadSchema, {
      minItems: 1,
      maxItems: 10,
      description: 'The sample message payloads on which the pipeline activity is run.',
    }),
  }),
} as const

export type PipelineactivitiesModel = {
  [k in keyof typeof PipelineactivitiesModel]: UnwrapSchema<(typeof PipelineactivitiesModel)[k]>
}
