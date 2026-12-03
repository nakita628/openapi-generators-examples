import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostActivateAnomalyDetectorKey() {
  return ['ActivateAnomalyDetector', '/ActivateAnomalyDetector', 'POST'] as const
}

export function usePostActivateAnomalyDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.ActivateAnomalyDetector.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ActivateAnomalyDetector.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ActivateAnomalyDetector.post>[0]
      options?: Parameters<typeof client.ActivateAnomalyDetector.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActivateAnomalyDetectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ActivateAnomalyDetector.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ActivateAnomalyDetector.post>[0]
        options?: Parameters<typeof client.ActivateAnomalyDetector.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ActivateAnomalyDetector.post>[0]
            options?: Parameters<typeof client.ActivateAnomalyDetector.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ActivateAnomalyDetector.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackTestAnomalyDetectorKey() {
  return ['BackTestAnomalyDetector', '/BackTestAnomalyDetector', 'POST'] as const
}

export function usePostBackTestAnomalyDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.BackTestAnomalyDetector.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.BackTestAnomalyDetector.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.BackTestAnomalyDetector.post>[0]
      options?: Parameters<typeof client.BackTestAnomalyDetector.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackTestAnomalyDetectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.BackTestAnomalyDetector.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.BackTestAnomalyDetector.post>[0]
        options?: Parameters<typeof client.BackTestAnomalyDetector.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.BackTestAnomalyDetector.post>[0]
            options?: Parameters<typeof client.BackTestAnomalyDetector.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.BackTestAnomalyDetector.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateAlertKey() {
  return ['CreateAlert', '/CreateAlert', 'POST'] as const
}

export function usePostCreateAlert<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateAlert.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateAlert.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateAlert.post>[0]
      options?: Parameters<typeof client.CreateAlert.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateAlertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreateAlert.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateAlert.post>[0]
        options?: Parameters<typeof client.CreateAlert.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateAlert.post>[0]
            options?: Parameters<typeof client.CreateAlert.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateAlert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateAnomalyDetectorKey() {
  return ['CreateAnomalyDetector', '/CreateAnomalyDetector', 'POST'] as const
}

export function usePostCreateAnomalyDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateAnomalyDetector.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateAnomalyDetector.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateAnomalyDetector.post>[0]
      options?: Parameters<typeof client.CreateAnomalyDetector.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateAnomalyDetectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.CreateAnomalyDetector.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateAnomalyDetector.post>[0]
        options?: Parameters<typeof client.CreateAnomalyDetector.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateAnomalyDetector.post>[0]
            options?: Parameters<typeof client.CreateAnomalyDetector.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateAnomalyDetector.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateMetricSetKey() {
  return ['CreateMetricSet', '/CreateMetricSet', 'POST'] as const
}

export function usePostCreateMetricSet<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateMetricSet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateMetricSet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateMetricSet.post>[0]
      options?: Parameters<typeof client.CreateMetricSet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateMetricSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreateMetricSet.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateMetricSet.post>[0]
        options?: Parameters<typeof client.CreateMetricSet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateMetricSet.post>[0]
            options?: Parameters<typeof client.CreateMetricSet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateMetricSet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeactivateAnomalyDetectorKey() {
  return ['DeactivateAnomalyDetector', '/DeactivateAnomalyDetector', 'POST'] as const
}

export function usePostDeactivateAnomalyDetector<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DeactivateAnomalyDetector.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.DeactivateAnomalyDetector.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeactivateAnomalyDetector.post>[0]
      options?: Parameters<typeof client.DeactivateAnomalyDetector.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeactivateAnomalyDetectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DeactivateAnomalyDetector.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeactivateAnomalyDetector.post>[0]
        options?: Parameters<typeof client.DeactivateAnomalyDetector.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeactivateAnomalyDetector.post>[0]
            options?: Parameters<typeof client.DeactivateAnomalyDetector.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeactivateAnomalyDetector.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteAlertKey() {
  return ['DeleteAlert', '/DeleteAlert', 'POST'] as const
}

export function usePostDeleteAlert<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteAlert.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeleteAlert.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteAlert.post>[0]
      options?: Parameters<typeof client.DeleteAlert.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteAlertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DeleteAlert.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteAlert.post>[0]
        options?: Parameters<typeof client.DeleteAlert.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteAlert.post>[0]
            options?: Parameters<typeof client.DeleteAlert.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteAlert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteAnomalyDetectorKey() {
  return ['DeleteAnomalyDetector', '/DeleteAnomalyDetector', 'POST'] as const
}

export function usePostDeleteAnomalyDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.DeleteAnomalyDetector.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DeleteAnomalyDetector.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DeleteAnomalyDetector.post>[0]
      options?: Parameters<typeof client.DeleteAnomalyDetector.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteAnomalyDetectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DeleteAnomalyDetector.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DeleteAnomalyDetector.post>[0]
        options?: Parameters<typeof client.DeleteAnomalyDetector.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DeleteAnomalyDetector.post>[0]
            options?: Parameters<typeof client.DeleteAnomalyDetector.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DeleteAnomalyDetector.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeAlertKey() {
  return ['DescribeAlert', '/DescribeAlert', 'POST'] as const
}

export function usePostDescribeAlert<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeAlert.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DescribeAlert.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DescribeAlert.post>[0]
      options?: Parameters<typeof client.DescribeAlert.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeAlertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DescribeAlert.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DescribeAlert.post>[0]
        options?: Parameters<typeof client.DescribeAlert.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DescribeAlert.post>[0]
            options?: Parameters<typeof client.DescribeAlert.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DescribeAlert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeAnomalyDetectionExecutionsKey() {
  return [
    'DescribeAnomalyDetectionExecutions',
    '/DescribeAnomalyDetectionExecutions',
    'POST',
  ] as const
}

export function usePostDescribeAnomalyDetectionExecutions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.DescribeAnomalyDetectionExecutions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.DescribeAnomalyDetectionExecutions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DescribeAnomalyDetectionExecutions.post>[0]
      options?: Parameters<typeof client.DescribeAnomalyDetectionExecutions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeAnomalyDetectionExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DescribeAnomalyDetectionExecutions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DescribeAnomalyDetectionExecutions.post>[0]
        options?: Parameters<typeof client.DescribeAnomalyDetectionExecutions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DescribeAnomalyDetectionExecutions.post>[0]
            options?: Parameters<typeof client.DescribeAnomalyDetectionExecutions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DescribeAnomalyDetectionExecutions.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeAnomalyDetectorKey() {
  return ['DescribeAnomalyDetector', '/DescribeAnomalyDetector', 'POST'] as const
}

export function usePostDescribeAnomalyDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeAnomalyDetector.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.DescribeAnomalyDetector.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DescribeAnomalyDetector.post>[0]
      options?: Parameters<typeof client.DescribeAnomalyDetector.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeAnomalyDetectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DescribeAnomalyDetector.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DescribeAnomalyDetector.post>[0]
        options?: Parameters<typeof client.DescribeAnomalyDetector.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DescribeAnomalyDetector.post>[0]
            options?: Parameters<typeof client.DescribeAnomalyDetector.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DescribeAnomalyDetector.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeMetricSetKey() {
  return ['DescribeMetricSet', '/DescribeMetricSet', 'POST'] as const
}

export function usePostDescribeMetricSet<
  TError = Exclude<Awaited<ReturnType<typeof client.DescribeMetricSet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DescribeMetricSet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DescribeMetricSet.post>[0]
      options?: Parameters<typeof client.DescribeMetricSet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeMetricSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DescribeMetricSet.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DescribeMetricSet.post>[0]
        options?: Parameters<typeof client.DescribeMetricSet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DescribeMetricSet.post>[0]
            options?: Parameters<typeof client.DescribeMetricSet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DescribeMetricSet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectMetricSetConfigKey() {
  return ['DetectMetricSetConfig', '/DetectMetricSetConfig', 'POST'] as const
}

export function usePostDetectMetricSetConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.DetectMetricSetConfig.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DetectMetricSetConfig.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DetectMetricSetConfig.post>[0]
      options?: Parameters<typeof client.DetectMetricSetConfig.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectMetricSetConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.DetectMetricSetConfig.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DetectMetricSetConfig.post>[0]
        options?: Parameters<typeof client.DetectMetricSetConfig.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DetectMetricSetConfig.post>[0]
            options?: Parameters<typeof client.DetectMetricSetConfig.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DetectMetricSetConfig.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetAnomalyGroupKey() {
  return ['GetAnomalyGroup', '/GetAnomalyGroup', 'POST'] as const
}

export function usePostGetAnomalyGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.GetAnomalyGroup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetAnomalyGroup.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetAnomalyGroup.post>[0]
      options?: Parameters<typeof client.GetAnomalyGroup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetAnomalyGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetAnomalyGroup.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetAnomalyGroup.post>[0]
        options?: Parameters<typeof client.GetAnomalyGroup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetAnomalyGroup.post>[0]
            options?: Parameters<typeof client.GetAnomalyGroup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetAnomalyGroup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetDataQualityMetricsKey() {
  return ['GetDataQualityMetrics', '/GetDataQualityMetrics', 'POST'] as const
}

export function usePostGetDataQualityMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.GetDataQualityMetrics.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetDataQualityMetrics.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetDataQualityMetrics.post>[0]
      options?: Parameters<typeof client.GetDataQualityMetrics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetDataQualityMetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.GetDataQualityMetrics.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetDataQualityMetrics.post>[0]
        options?: Parameters<typeof client.GetDataQualityMetrics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetDataQualityMetrics.post>[0]
            options?: Parameters<typeof client.GetDataQualityMetrics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetDataQualityMetrics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetFeedbackKey() {
  return ['GetFeedback', '/GetFeedback', 'POST'] as const
}

export function usePostGetFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.GetFeedback.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetFeedback.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetFeedback.post>[0]
      options?: Parameters<typeof client.GetFeedback.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetFeedback.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetFeedback.post>[0]
        options?: Parameters<typeof client.GetFeedback.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetFeedback.post>[0]
            options?: Parameters<typeof client.GetFeedback.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetFeedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetSampleDataKey() {
  return ['GetSampleData', '/GetSampleData', 'POST'] as const
}

export function usePostGetSampleData<
  TError = Exclude<Awaited<ReturnType<typeof client.GetSampleData.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetSampleData.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetSampleData.post>[0]
      options?: Parameters<typeof client.GetSampleData.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetSampleDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetSampleData.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetSampleData.post>[0]
        options?: Parameters<typeof client.GetSampleData.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetSampleData.post>[0]
            options?: Parameters<typeof client.GetSampleData.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetSampleData.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListAlertsKey() {
  return ['ListAlerts', '/ListAlerts', 'POST'] as const
}

export function usePostListAlerts<
  TError = Exclude<Awaited<ReturnType<typeof client.ListAlerts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListAlerts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListAlerts.post>[0]
      options?: Parameters<typeof client.ListAlerts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListAlertsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListAlerts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListAlerts.post>[0]
        options?: Parameters<typeof client.ListAlerts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListAlerts.post>[0]
            options?: Parameters<typeof client.ListAlerts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListAlerts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListAnomalyDetectorsKey() {
  return ['ListAnomalyDetectors', '/ListAnomalyDetectors', 'POST'] as const
}

export function usePostListAnomalyDetectors<
  TError = Exclude<Awaited<ReturnType<typeof client.ListAnomalyDetectors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListAnomalyDetectors.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListAnomalyDetectors.post>[0]
      options?: Parameters<typeof client.ListAnomalyDetectors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListAnomalyDetectorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListAnomalyDetectors.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListAnomalyDetectors.post>[0]
        options?: Parameters<typeof client.ListAnomalyDetectors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListAnomalyDetectors.post>[0]
            options?: Parameters<typeof client.ListAnomalyDetectors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListAnomalyDetectors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListAnomalyGroupRelatedMetricsKey() {
  return ['ListAnomalyGroupRelatedMetrics', '/ListAnomalyGroupRelatedMetrics', 'POST'] as const
}

export function usePostListAnomalyGroupRelatedMetrics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListAnomalyGroupRelatedMetrics.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ListAnomalyGroupRelatedMetrics.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListAnomalyGroupRelatedMetrics.post>[0]
      options?: Parameters<typeof client.ListAnomalyGroupRelatedMetrics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListAnomalyGroupRelatedMetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListAnomalyGroupRelatedMetrics.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListAnomalyGroupRelatedMetrics.post>[0]
        options?: Parameters<typeof client.ListAnomalyGroupRelatedMetrics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListAnomalyGroupRelatedMetrics.post>[0]
            options?: Parameters<typeof client.ListAnomalyGroupRelatedMetrics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListAnomalyGroupRelatedMetrics.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListAnomalyGroupSummariesKey() {
  return ['ListAnomalyGroupSummaries', '/ListAnomalyGroupSummaries', 'POST'] as const
}

export function usePostListAnomalyGroupSummaries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListAnomalyGroupSummaries.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ListAnomalyGroupSummaries.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListAnomalyGroupSummaries.post>[0]
      options?: Parameters<typeof client.ListAnomalyGroupSummaries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListAnomalyGroupSummariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListAnomalyGroupSummaries.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListAnomalyGroupSummaries.post>[0]
        options?: Parameters<typeof client.ListAnomalyGroupSummaries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListAnomalyGroupSummaries.post>[0]
            options?: Parameters<typeof client.ListAnomalyGroupSummaries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListAnomalyGroupSummaries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListAnomalyGroupTimeSeriesKey() {
  return ['ListAnomalyGroupTimeSeries', '/ListAnomalyGroupTimeSeries', 'POST'] as const
}

export function usePostListAnomalyGroupTimeSeries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListAnomalyGroupTimeSeries.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ListAnomalyGroupTimeSeries.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListAnomalyGroupTimeSeries.post>[0]
      options?: Parameters<typeof client.ListAnomalyGroupTimeSeries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListAnomalyGroupTimeSeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListAnomalyGroupTimeSeries.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListAnomalyGroupTimeSeries.post>[0]
        options?: Parameters<typeof client.ListAnomalyGroupTimeSeries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListAnomalyGroupTimeSeries.post>[0]
            options?: Parameters<typeof client.ListAnomalyGroupTimeSeries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListAnomalyGroupTimeSeries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListMetricSetsKey() {
  return ['ListMetricSets', '/ListMetricSets', 'POST'] as const
}

export function usePostListMetricSets<
  TError = Exclude<Awaited<ReturnType<typeof client.ListMetricSets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListMetricSets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListMetricSets.post>[0]
      options?: Parameters<typeof client.ListMetricSets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListMetricSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListMetricSets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListMetricSets.post>[0]
        options?: Parameters<typeof client.ListMetricSets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListMetricSets.post>[0]
            options?: Parameters<typeof client.ListMetricSets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListMetricSets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPutFeedbackKey() {
  return ['PutFeedback', '/PutFeedback', 'POST'] as const
}

export function usePostPutFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.PutFeedback.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PutFeedback.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PutFeedback.post>[0]
      options?: Parameters<typeof client.PutFeedback.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPutFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PutFeedback.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PutFeedback.post>[0]
        options?: Parameters<typeof client.PutFeedback.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PutFeedback.post>[0]
            options?: Parameters<typeof client.PutFeedback.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.PutFeedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateAlertKey() {
  return ['UpdateAlert', '/UpdateAlert', 'POST'] as const
}

export function usePostUpdateAlert<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateAlert.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UpdateAlert.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateAlert.post>[0]
      options?: Parameters<typeof client.UpdateAlert.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateAlertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UpdateAlert.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateAlert.post>[0]
        options?: Parameters<typeof client.UpdateAlert.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateAlert.post>[0]
            options?: Parameters<typeof client.UpdateAlert.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateAlert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateAnomalyDetectorKey() {
  return ['UpdateAnomalyDetector', '/UpdateAnomalyDetector', 'POST'] as const
}

export function usePostUpdateAnomalyDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateAnomalyDetector.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UpdateAnomalyDetector.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateAnomalyDetector.post>[0]
      options?: Parameters<typeof client.UpdateAnomalyDetector.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateAnomalyDetectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.UpdateAnomalyDetector.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateAnomalyDetector.post>[0]
        options?: Parameters<typeof client.UpdateAnomalyDetector.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateAnomalyDetector.post>[0]
            options?: Parameters<typeof client.UpdateAnomalyDetector.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateAnomalyDetector.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateMetricSetKey() {
  return ['UpdateMetricSet', '/UpdateMetricSet', 'POST'] as const
}

export function usePostUpdateMetricSet<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateMetricSet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UpdateMetricSet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateMetricSet.post>[0]
      options?: Parameters<typeof client.UpdateMetricSet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateMetricSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UpdateMetricSet.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateMetricSet.post>[0]
        options?: Parameters<typeof client.UpdateMetricSet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateMetricSet.post>[0]
            options?: Parameters<typeof client.UpdateMetricSet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateMetricSet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
