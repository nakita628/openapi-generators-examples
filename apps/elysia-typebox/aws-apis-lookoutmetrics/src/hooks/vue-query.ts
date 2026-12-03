import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getActivateAnomalyDetectorKey() {
  return ['ActivateAnomalyDetector'] as const
}

export function getBackTestAnomalyDetectorKey() {
  return ['BackTestAnomalyDetector'] as const
}

export function getCreateAlertKey() {
  return ['CreateAlert'] as const
}

export function getCreateAnomalyDetectorKey() {
  return ['CreateAnomalyDetector'] as const
}

export function getCreateMetricSetKey() {
  return ['CreateMetricSet'] as const
}

export function getDeactivateAnomalyDetectorKey() {
  return ['DeactivateAnomalyDetector'] as const
}

export function getDeleteAlertKey() {
  return ['DeleteAlert'] as const
}

export function getDeleteAnomalyDetectorKey() {
  return ['DeleteAnomalyDetector'] as const
}

export function getDescribeAlertKey() {
  return ['DescribeAlert'] as const
}

export function getDescribeAnomalyDetectionExecutionsKey() {
  return ['DescribeAnomalyDetectionExecutions'] as const
}

export function getDescribeAnomalyDetectorKey() {
  return ['DescribeAnomalyDetector'] as const
}

export function getDescribeMetricSetKey() {
  return ['DescribeMetricSet'] as const
}

export function getDetectMetricSetConfigKey() {
  return ['DetectMetricSetConfig'] as const
}

export function getGetAnomalyGroupKey() {
  return ['GetAnomalyGroup'] as const
}

export function getGetDataQualityMetricsKey() {
  return ['GetDataQualityMetrics'] as const
}

export function getGetFeedbackKey() {
  return ['GetFeedback'] as const
}

export function getGetSampleDataKey() {
  return ['GetSampleData'] as const
}

export function getListAlertsKey() {
  return ['ListAlerts'] as const
}

export function getListAnomalyDetectorsKey() {
  return ['ListAnomalyDetectors'] as const
}

export function getListAnomalyGroupRelatedMetricsKey() {
  return ['ListAnomalyGroupRelatedMetrics'] as const
}

export function getListAnomalyGroupSummariesKey() {
  return ['ListAnomalyGroupSummaries'] as const
}

export function getListAnomalyGroupTimeSeriesKey() {
  return ['ListAnomalyGroupTimeSeries'] as const
}

export function getListMetricSetsKey() {
  return ['ListMetricSets'] as const
}

export function getPutFeedbackKey() {
  return ['PutFeedback'] as const
}

export function getUpdateAlertKey() {
  return ['UpdateAlert'] as const
}

export function getUpdateAnomalyDetectorKey() {
  return ['UpdateAnomalyDetector'] as const
}

export function getUpdateMetricSetKey() {
  return ['UpdateMetricSet'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPostActivateAnomalyDetectorMutationKey() {
  return ['ActivateAnomalyDetector', '/ActivateAnomalyDetector', 'POST'] as const
}

export function getPostActivateAnomalyDetectorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ActivateAnomalyDetector.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ActivateAnomalyDetector.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ActivateAnomalyDetector.post>[0]
      options?: Parameters<typeof client.ActivateAnomalyDetector.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActivateAnomalyDetectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ActivateAnomalyDetector.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActivateAnomalyDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.ActivateAnomalyDetector.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ActivateAnomalyDetector.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ActivateAnomalyDetector.post>[0]
            options?: Parameters<typeof client.ActivateAnomalyDetector.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActivateAnomalyDetectorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackTestAnomalyDetectorMutationKey() {
  return ['BackTestAnomalyDetector', '/BackTestAnomalyDetector', 'POST'] as const
}

export function getPostBackTestAnomalyDetectorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.BackTestAnomalyDetector.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.BackTestAnomalyDetector.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.BackTestAnomalyDetector.post>[0]
      options?: Parameters<typeof client.BackTestAnomalyDetector.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackTestAnomalyDetectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.BackTestAnomalyDetector.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackTestAnomalyDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.BackTestAnomalyDetector.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.BackTestAnomalyDetector.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.BackTestAnomalyDetector.post>[0]
            options?: Parameters<typeof client.BackTestAnomalyDetector.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBackTestAnomalyDetectorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCreateAlertMutationKey() {
  return ['CreateAlert', '/CreateAlert', 'POST'] as const
}

export function getPostCreateAlertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateAlert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateAlert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateAlert.post>[0]
      options?: Parameters<typeof client.CreateAlert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateAlertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateAlert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateAlert<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateAlert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CreateAlert.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CreateAlert.post>[0]
            options?: Parameters<typeof client.CreateAlert.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreateAlertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCreateAnomalyDetectorMutationKey() {
  return ['CreateAnomalyDetector', '/CreateAnomalyDetector', 'POST'] as const
}

export function getPostCreateAnomalyDetectorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateAnomalyDetector.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateAnomalyDetector.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateAnomalyDetector.post>[0]
      options?: Parameters<typeof client.CreateAnomalyDetector.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateAnomalyDetectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateAnomalyDetector.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateAnomalyDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateAnomalyDetector.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CreateAnomalyDetector.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CreateAnomalyDetector.post>[0]
            options?: Parameters<typeof client.CreateAnomalyDetector.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreateAnomalyDetectorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCreateMetricSetMutationKey() {
  return ['CreateMetricSet', '/CreateMetricSet', 'POST'] as const
}

export function getPostCreateMetricSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateMetricSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateMetricSet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateMetricSet.post>[0]
      options?: Parameters<typeof client.CreateMetricSet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateMetricSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateMetricSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateMetricSet<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateMetricSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CreateMetricSet.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CreateMetricSet.post>[0]
            options?: Parameters<typeof client.CreateMetricSet.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreateMetricSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeactivateAnomalyDetectorMutationKey() {
  return ['DeactivateAnomalyDetector', '/DeactivateAnomalyDetector', 'POST'] as const
}

export function getPostDeactivateAnomalyDetectorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DeactivateAnomalyDetector.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.DeactivateAnomalyDetector.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.DeactivateAnomalyDetector.post>[0]
      options?: Parameters<typeof client.DeactivateAnomalyDetector.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeactivateAnomalyDetectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeactivateAnomalyDetector.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeactivateAnomalyDetector<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DeactivateAnomalyDetector.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DeactivateAnomalyDetector.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DeactivateAnomalyDetector.post>[0]
            options?: Parameters<typeof client.DeactivateAnomalyDetector.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeactivateAnomalyDetectorMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteAlertMutationKey() {
  return ['DeleteAlert', '/DeleteAlert', 'POST'] as const
}

export function getPostDeleteAlertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteAlert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeleteAlert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteAlert.post>[0]
      options?: Parameters<typeof client.DeleteAlert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteAlertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteAlert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteAlert<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteAlert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.DeleteAlert.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteAlert.post>[0]
            options?: Parameters<typeof client.DeleteAlert.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeleteAlertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteAnomalyDetectorMutationKey() {
  return ['DeleteAnomalyDetector', '/DeleteAnomalyDetector', 'POST'] as const
}

export function getPostDeleteAnomalyDetectorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteAnomalyDetector.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DeleteAnomalyDetector.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DeleteAnomalyDetector.post>[0]
      options?: Parameters<typeof client.DeleteAnomalyDetector.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteAnomalyDetectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DeleteAnomalyDetector.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeleteAnomalyDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteAnomalyDetector.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DeleteAnomalyDetector.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DeleteAnomalyDetector.post>[0]
            options?: Parameters<typeof client.DeleteAnomalyDetector.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeleteAnomalyDetectorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDescribeAlertMutationKey() {
  return ['DescribeAlert', '/DescribeAlert', 'POST'] as const
}

export function getPostDescribeAlertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeAlert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DescribeAlert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DescribeAlert.post>[0]
      options?: Parameters<typeof client.DescribeAlert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeAlertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DescribeAlert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDescribeAlert<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeAlert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.DescribeAlert.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.DescribeAlert.post>[0]
            options?: Parameters<typeof client.DescribeAlert.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDescribeAlertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDescribeAnomalyDetectionExecutionsMutationKey() {
  return [
    'DescribeAnomalyDetectionExecutions',
    '/DescribeAnomalyDetectionExecutions',
    'POST',
  ] as const
}

export function getPostDescribeAnomalyDetectionExecutionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DescribeAnomalyDetectionExecutions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.DescribeAnomalyDetectionExecutions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.DescribeAnomalyDetectionExecutions.post>[0]
      options?: Parameters<typeof client.DescribeAnomalyDetectionExecutions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeAnomalyDetectionExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DescribeAnomalyDetectionExecutions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDescribeAnomalyDetectionExecutions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DescribeAnomalyDetectionExecutions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DescribeAnomalyDetectionExecutions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DescribeAnomalyDetectionExecutions.post>[0]
            options?: Parameters<typeof client.DescribeAnomalyDetectionExecutions.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDescribeAnomalyDetectionExecutionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDescribeAnomalyDetectorMutationKey() {
  return ['DescribeAnomalyDetector', '/DescribeAnomalyDetector', 'POST'] as const
}

export function getPostDescribeAnomalyDetectorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeAnomalyDetector.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.DescribeAnomalyDetector.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.DescribeAnomalyDetector.post>[0]
      options?: Parameters<typeof client.DescribeAnomalyDetector.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeAnomalyDetectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DescribeAnomalyDetector.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDescribeAnomalyDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeAnomalyDetector.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DescribeAnomalyDetector.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DescribeAnomalyDetector.post>[0]
            options?: Parameters<typeof client.DescribeAnomalyDetector.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDescribeAnomalyDetectorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDescribeMetricSetMutationKey() {
  return ['DescribeMetricSet', '/DescribeMetricSet', 'POST'] as const
}

export function getPostDescribeMetricSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeMetricSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DescribeMetricSet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DescribeMetricSet.post>[0]
      options?: Parameters<typeof client.DescribeMetricSet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeMetricSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DescribeMetricSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDescribeMetricSet<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeMetricSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DescribeMetricSet.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DescribeMetricSet.post>[0]
            options?: Parameters<typeof client.DescribeMetricSet.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDescribeMetricSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDetectMetricSetConfigMutationKey() {
  return ['DetectMetricSetConfig', '/DetectMetricSetConfig', 'POST'] as const
}

export function getPostDetectMetricSetConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DetectMetricSetConfig.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DetectMetricSetConfig.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DetectMetricSetConfig.post>[0]
      options?: Parameters<typeof client.DetectMetricSetConfig.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectMetricSetConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DetectMetricSetConfig.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectMetricSetConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.DetectMetricSetConfig.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DetectMetricSetConfig.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DetectMetricSetConfig.post>[0]
            options?: Parameters<typeof client.DetectMetricSetConfig.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectMetricSetConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetAnomalyGroupMutationKey() {
  return ['GetAnomalyGroup', '/GetAnomalyGroup', 'POST'] as const
}

export function getPostGetAnomalyGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetAnomalyGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetAnomalyGroup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetAnomalyGroup.post>[0]
      options?: Parameters<typeof client.GetAnomalyGroup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetAnomalyGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetAnomalyGroup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetAnomalyGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.GetAnomalyGroup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GetAnomalyGroup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GetAnomalyGroup.post>[0]
            options?: Parameters<typeof client.GetAnomalyGroup.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetAnomalyGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetDataQualityMetricsMutationKey() {
  return ['GetDataQualityMetrics', '/GetDataQualityMetrics', 'POST'] as const
}

export function getPostGetDataQualityMetricsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetDataQualityMetrics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetDataQualityMetrics.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetDataQualityMetrics.post>[0]
      options?: Parameters<typeof client.GetDataQualityMetrics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetDataQualityMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetDataQualityMetrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetDataQualityMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.GetDataQualityMetrics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetDataQualityMetrics.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetDataQualityMetrics.post>[0]
            options?: Parameters<typeof client.GetDataQualityMetrics.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetDataQualityMetricsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetFeedbackMutationKey() {
  return ['GetFeedback', '/GetFeedback', 'POST'] as const
}

export function getPostGetFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetFeedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetFeedback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetFeedback.post>[0]
      options?: Parameters<typeof client.GetFeedback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetFeedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.GetFeedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GetFeedback.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GetFeedback.post>[0]
            options?: Parameters<typeof client.GetFeedback.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetFeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetSampleDataMutationKey() {
  return ['GetSampleData', '/GetSampleData', 'POST'] as const
}

export function getPostGetSampleDataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetSampleData.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetSampleData.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetSampleData.post>[0]
      options?: Parameters<typeof client.GetSampleData.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetSampleDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetSampleData.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetSampleData<
  TError = Exclude<Awaited<ReturnType<typeof client.GetSampleData.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GetSampleData.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GetSampleData.post>[0]
            options?: Parameters<typeof client.GetSampleData.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetSampleDataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListAlertsMutationKey() {
  return ['ListAlerts', '/ListAlerts', 'POST'] as const
}

export function getPostListAlertsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListAlerts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListAlerts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListAlerts.post>[0]
      options?: Parameters<typeof client.ListAlerts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListAlertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListAlerts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListAlerts<
  TError = Exclude<Awaited<ReturnType<typeof client.ListAlerts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ListAlerts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ListAlerts.post>[0]
            options?: Parameters<typeof client.ListAlerts.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListAlertsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListAnomalyDetectorsMutationKey() {
  return ['ListAnomalyDetectors', '/ListAnomalyDetectors', 'POST'] as const
}

export function getPostListAnomalyDetectorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListAnomalyDetectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListAnomalyDetectors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListAnomalyDetectors.post>[0]
      options?: Parameters<typeof client.ListAnomalyDetectors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListAnomalyDetectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListAnomalyDetectors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListAnomalyDetectors<
  TError = Exclude<Awaited<ReturnType<typeof client.ListAnomalyDetectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListAnomalyDetectors.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListAnomalyDetectors.post>[0]
            options?: Parameters<typeof client.ListAnomalyDetectors.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListAnomalyDetectorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListAnomalyGroupRelatedMetricsMutationKey() {
  return ['ListAnomalyGroupRelatedMetrics', '/ListAnomalyGroupRelatedMetrics', 'POST'] as const
}

export function getPostListAnomalyGroupRelatedMetricsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListAnomalyGroupRelatedMetrics.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ListAnomalyGroupRelatedMetrics.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ListAnomalyGroupRelatedMetrics.post>[0]
      options?: Parameters<typeof client.ListAnomalyGroupRelatedMetrics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListAnomalyGroupRelatedMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListAnomalyGroupRelatedMetrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListAnomalyGroupRelatedMetrics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListAnomalyGroupRelatedMetrics.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListAnomalyGroupRelatedMetrics.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListAnomalyGroupRelatedMetrics.post>[0]
            options?: Parameters<typeof client.ListAnomalyGroupRelatedMetrics.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListAnomalyGroupRelatedMetricsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListAnomalyGroupSummariesMutationKey() {
  return ['ListAnomalyGroupSummaries', '/ListAnomalyGroupSummaries', 'POST'] as const
}

export function getPostListAnomalyGroupSummariesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListAnomalyGroupSummaries.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ListAnomalyGroupSummaries.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ListAnomalyGroupSummaries.post>[0]
      options?: Parameters<typeof client.ListAnomalyGroupSummaries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListAnomalyGroupSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListAnomalyGroupSummaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListAnomalyGroupSummaries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListAnomalyGroupSummaries.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListAnomalyGroupSummaries.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListAnomalyGroupSummaries.post>[0]
            options?: Parameters<typeof client.ListAnomalyGroupSummaries.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListAnomalyGroupSummariesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListAnomalyGroupTimeSeriesMutationKey() {
  return ['ListAnomalyGroupTimeSeries', '/ListAnomalyGroupTimeSeries', 'POST'] as const
}

export function getPostListAnomalyGroupTimeSeriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListAnomalyGroupTimeSeries.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ListAnomalyGroupTimeSeries.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ListAnomalyGroupTimeSeries.post>[0]
      options?: Parameters<typeof client.ListAnomalyGroupTimeSeries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListAnomalyGroupTimeSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListAnomalyGroupTimeSeries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListAnomalyGroupTimeSeries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListAnomalyGroupTimeSeries.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ListAnomalyGroupTimeSeries.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ListAnomalyGroupTimeSeries.post>[0]
            options?: Parameters<typeof client.ListAnomalyGroupTimeSeries.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListAnomalyGroupTimeSeriesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListMetricSetsMutationKey() {
  return ['ListMetricSets', '/ListMetricSets', 'POST'] as const
}

export function getPostListMetricSetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListMetricSets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListMetricSets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListMetricSets.post>[0]
      options?: Parameters<typeof client.ListMetricSets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListMetricSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListMetricSets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListMetricSets<
  TError = Exclude<Awaited<ReturnType<typeof client.ListMetricSets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ListMetricSets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ListMetricSets.post>[0]
            options?: Parameters<typeof client.ListMetricSets.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListMetricSetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPutFeedbackMutationKey() {
  return ['PutFeedback', '/PutFeedback', 'POST'] as const
}

export function getPostPutFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PutFeedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PutFeedback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PutFeedback.post>[0]
      options?: Parameters<typeof client.PutFeedback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPutFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PutFeedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPutFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.PutFeedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.PutFeedback.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.PutFeedback.post>[0]
            options?: Parameters<typeof client.PutFeedback.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPutFeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateAlertMutationKey() {
  return ['UpdateAlert', '/UpdateAlert', 'POST'] as const
}

export function getPostUpdateAlertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateAlert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UpdateAlert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateAlert.post>[0]
      options?: Parameters<typeof client.UpdateAlert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateAlertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateAlert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateAlert<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateAlert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.UpdateAlert.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateAlert.post>[0]
            options?: Parameters<typeof client.UpdateAlert.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUpdateAlertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateAnomalyDetectorMutationKey() {
  return ['UpdateAnomalyDetector', '/UpdateAnomalyDetector', 'POST'] as const
}

export function getPostUpdateAnomalyDetectorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateAnomalyDetector.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UpdateAnomalyDetector.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateAnomalyDetector.post>[0]
      options?: Parameters<typeof client.UpdateAnomalyDetector.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateAnomalyDetectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateAnomalyDetector.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateAnomalyDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateAnomalyDetector.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.UpdateAnomalyDetector.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateAnomalyDetector.post>[0]
            options?: Parameters<typeof client.UpdateAnomalyDetector.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUpdateAnomalyDetectorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateMetricSetMutationKey() {
  return ['UpdateMetricSet', '/UpdateMetricSet', 'POST'] as const
}

export function getPostUpdateMetricSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateMetricSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UpdateMetricSet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateMetricSet.post>[0]
      options?: Parameters<typeof client.UpdateMetricSet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateMetricSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateMetricSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateMetricSet<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateMetricSet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.UpdateMetricSet.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateMetricSet.post>[0]
            options?: Parameters<typeof client.UpdateMetricSet.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUpdateMetricSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
