import { t } from 'elysia'

export const BundlesParameterParamsSchema = t.Boolean()

export const ExplainParameterParamsSchema = t.String()

export const IdParameterParamsSchema = t.String()

export const IfNoneMatchParameterParamsSchema = t.String()

export const InputParameterParamsSchema = t.Record(t.String(), t.Unknown(), {
  example: { input: { example: { flag: true } } },
})

export const InstrumentParameterParamsSchema = t.Boolean()

export const MetricsParameterParamsSchema = t.Boolean()

export const PathParameterParamsSchema = t.String()

export const PluginsParameterParamsSchema = t.Boolean()

export const PrettyParameterParamsSchema = t.Boolean()

export const ProvenanceParameterParamsSchema = t.Boolean()

export const QParameterParamsSchema = t.String()

export const WebhookPathParameterParamsSchema = t.String()
