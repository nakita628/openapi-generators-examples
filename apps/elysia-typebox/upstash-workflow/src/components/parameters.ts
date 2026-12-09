import { t } from 'elysia'

export const DLQMultipleIdsQueryParamsSchema = t.Array(t.String(), { minItems: 1 })

export const DLQOverrideRetriesParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const DLQOverrideDelayParamsSchema = t.String()

export const DLQOverrideRetryDelayParamsSchema = t.String()

export const DLQOverrideFlowControlKeyParamsSchema = t.String()

export const DLQOverrideFlowControlValueParamsSchema = t.String()

export const DLQOverrideLabelParamsSchema = t.String()

export const DLQOverrideFailureCallbackParamsSchema = t.String()

export const DLQFromDateFilterParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const DLQToDateFilterParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const DLQWorkflowUrlFilterParamsSchema = t.Array(t.String())

export const DLQWorkflowRunIdFilterParamsSchema = t.String()

export const DLQWorkflowCreatedAtFilterParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const DLQLabelFilterParamsSchema = t.Array(t.String())

export const DLQFailureFunctionStateFilterParamsSchema = t.Array(t.String())

export const DLQCallerIpFilterParamsSchema = t.Array(t.String())

export const DLQFlowControlKeyFilterParamsSchema = t.Array(t.String())
