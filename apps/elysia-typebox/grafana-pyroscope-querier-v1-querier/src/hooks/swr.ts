import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getQuerierV1QuerierServiceKey() {
  return ['querier.v1.QuerierService'] as const
}

export function getPostQuerierV1QuerierServiceAnalyzeQueryKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/AnalyzeQuery', 'POST'] as const
}

export function usePostQuerierV1QuerierServiceAnalyzeQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuerierV1QuerierServiceAnalyzeQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']>[0]
        options: Parameters<(typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['querier.v1.QuerierService'].AnalyzeQuery.post(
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

export function getPostQuerierV1QuerierServiceDiffKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/Diff', 'POST'] as const
}

export function usePostQuerierV1QuerierServiceDiff<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['Diff']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['Diff']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['Diff']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['Diff']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuerierV1QuerierServiceDiffKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['Diff']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['querier.v1.QuerierService']['Diff']['post']>[0]
        options: Parameters<(typeof client)['querier.v1.QuerierService']['Diff']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['querier.v1.QuerierService']['Diff']['post']>[0]
            options: Parameters<(typeof client)['querier.v1.QuerierService']['Diff']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['querier.v1.QuerierService'].Diff.post(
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

export function getPostQuerierV1QuerierServiceGetProfileStatsKey() {
  return [
    'querier.v1.QuerierService',
    '/querier.v1.QuerierService/GetProfileStats',
    'POST',
  ] as const
}

export function usePostQuerierV1QuerierServiceGetProfileStats<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']>[0]
      options: Parameters<
        (typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuerierV1QuerierServiceGetProfileStatsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']>[0]
        options: Parameters<
          (typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['querier.v1.QuerierService'].GetProfileStats.post(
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

export function getPostQuerierV1QuerierServiceLabelNamesKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/LabelNames', 'POST'] as const
}

export function usePostQuerierV1QuerierServiceLabelNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['LabelNames']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['LabelNames']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['LabelNames']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['LabelNames']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuerierV1QuerierServiceLabelNamesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['LabelNames']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['querier.v1.QuerierService']['LabelNames']['post']>[0]
        options: Parameters<(typeof client)['querier.v1.QuerierService']['LabelNames']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['querier.v1.QuerierService']['LabelNames']['post']>[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['LabelNames']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['querier.v1.QuerierService'].LabelNames.post(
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

export function getPostQuerierV1QuerierServiceLabelValuesKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/LabelValues', 'POST'] as const
}

export function usePostQuerierV1QuerierServiceLabelValues<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['LabelValues']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['LabelValues']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['LabelValues']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['LabelValues']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuerierV1QuerierServiceLabelValuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['LabelValues']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['querier.v1.QuerierService']['LabelValues']['post']>[0]
        options: Parameters<(typeof client)['querier.v1.QuerierService']['LabelValues']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['querier.v1.QuerierService']['LabelValues']['post']>[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['LabelValues']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['querier.v1.QuerierService'].LabelValues.post(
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

export function getPostQuerierV1QuerierServiceProfileTypesKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/ProfileTypes', 'POST'] as const
}

export function usePostQuerierV1QuerierServiceProfileTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuerierV1QuerierServiceProfileTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']>[0]
        options: Parameters<(typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['querier.v1.QuerierService'].ProfileTypes.post(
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

export function getPostQuerierV1QuerierServiceQueryAnomaliesKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/QueryAnomalies', 'POST'] as const
}

export function usePostQuerierV1QuerierServiceQueryAnomalies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuerierV1QuerierServiceQueryAnomaliesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']>[0]
        options: Parameters<
          (typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['querier.v1.QuerierService'].QueryAnomalies.post(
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

export function getPostQuerierV1QuerierServiceSelectHeatmapKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/SelectHeatmap', 'POST'] as const
}

export function usePostQuerierV1QuerierServiceSelectHeatmap<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuerierV1QuerierServiceSelectHeatmapKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']>[0]
        options: Parameters<
          (typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['querier.v1.QuerierService'].SelectHeatmap.post(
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

export function getPostQuerierV1QuerierServiceSelectMergeProfileKey() {
  return [
    'querier.v1.QuerierService',
    '/querier.v1.QuerierService/SelectMergeProfile',
    'POST',
  ] as const
}

export function usePostQuerierV1QuerierServiceSelectMergeProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuerierV1QuerierServiceSelectMergeProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']
        >[0]
        options: Parameters<
          (typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['querier.v1.QuerierService'].SelectMergeProfile.post(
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

export function getPostQuerierV1QuerierServiceSelectMergeSpanProfileKey() {
  return [
    'querier.v1.QuerierService',
    '/querier.v1.QuerierService/SelectMergeSpanProfile',
    'POST',
  ] as const
}

export function usePostQuerierV1QuerierServiceSelectMergeSpanProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuerierV1QuerierServiceSelectMergeSpanProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']
        >[0]
        options: Parameters<
          (typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'querier.v1.QuerierService'
        ].SelectMergeSpanProfile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuerierV1QuerierServiceSelectMergeStacktracesKey() {
  return [
    'querier.v1.QuerierService',
    '/querier.v1.QuerierService/SelectMergeStacktraces',
    'POST',
  ] as const
}

export function usePostQuerierV1QuerierServiceSelectMergeStacktraces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']
      >[0]
      options: Parameters<
        (typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuerierV1QuerierServiceSelectMergeStacktracesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']
        >[0]
        options: Parameters<
          (typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'querier.v1.QuerierService'
        ].SelectMergeStacktraces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuerierV1QuerierServiceSelectSeriesKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/SelectSeries', 'POST'] as const
}

export function usePostQuerierV1QuerierServiceSelectSeries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['SelectSeries']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['SelectSeries']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['SelectSeries']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['SelectSeries']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuerierV1QuerierServiceSelectSeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['SelectSeries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['querier.v1.QuerierService']['SelectSeries']['post']>[0]
        options: Parameters<(typeof client)['querier.v1.QuerierService']['SelectSeries']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectSeries']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectSeries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['querier.v1.QuerierService'].SelectSeries.post(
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

export function getPostQuerierV1QuerierServiceSeriesKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/Series', 'POST'] as const
}

export function usePostQuerierV1QuerierServiceSeries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['Series']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['Series']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['Series']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['Series']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuerierV1QuerierServiceSeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['Series']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['querier.v1.QuerierService']['Series']['post']>[0]
        options: Parameters<(typeof client)['querier.v1.QuerierService']['Series']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['querier.v1.QuerierService']['Series']['post']>[0]
            options: Parameters<(typeof client)['querier.v1.QuerierService']['Series']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['querier.v1.QuerierService'].Series.post(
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
