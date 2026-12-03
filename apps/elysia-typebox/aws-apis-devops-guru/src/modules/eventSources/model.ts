import { t, type UnwrapSchema } from 'elysia'
import { AmazonCodeGuruProfilerIntegrationSchema } from '../../components/schemas'

export const EventSourcesModel = {
  UpdateEventSourcesConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEventSourcesConfigBody: t.Object({
    EventSources: t.Optional(
      t.Object(
        {
          AmazonCodeGuruProfiler: t.Optional(
            t.Intersect([AmazonCodeGuruProfilerIntegrationSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Information about the integration of DevOps Guru as consumer with another AWS service, such as AWS CodeGuru Profiler via EventBridge.',
        },
      ),
    ),
  }),
  DescribeEventSourcesConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type EventSourcesModel = {
  [k in keyof typeof EventSourcesModel]: UnwrapSchema<(typeof EventSourcesModel)[k]>
}
