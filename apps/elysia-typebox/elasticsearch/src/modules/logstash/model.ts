import { t, type UnwrapSchema } from 'elysia'
import { LogstashTypesPipelineSchema } from '../../components/schemas'

export const LogstashModel = {
  logstashGetPipeline1Params: t.Object({ id: t.Union([t.String(), t.Array(t.String())]) }),
  logstashGetPipeline1Response200: t.Record(t.String(), LogstashTypesPipelineSchema),
  logstashPutPipelineParams: t.Object({ id: t.String() }),
  logstashDeletePipelineParams: t.Object({ id: t.String() }),
  logstashGetPipelineResponse200: t.Record(t.String(), LogstashTypesPipelineSchema),
} as const

export type LogstashModel = {
  [k in keyof typeof LogstashModel]: UnwrapSchema<(typeof LogstashModel)[k]>
}
