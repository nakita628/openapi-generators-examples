import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getQuerierV1QuerierServiceKey() {
  return ['querier.v1.QuerierService'] as const
}

export function getPostQuerierV1QuerierServiceAnalyzeQueryMutationKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/AnalyzeQuery', 'POST'] as const
}

export function getPostQuerierV1QuerierServiceAnalyzeQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuerierV1QuerierServiceAnalyzeQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['querier.v1.QuerierService'].AnalyzeQuery.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostQuerierV1QuerierServiceAnalyzeQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['AnalyzeQuery']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuerierV1QuerierServiceAnalyzeQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuerierV1QuerierServiceDiffMutationKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/Diff', 'POST'] as const
}

export function getPostQuerierV1QuerierServiceDiffMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['Diff']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['Diff']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['Diff']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['Diff']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuerierV1QuerierServiceDiffMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['querier.v1.QuerierService'].Diff.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuerierV1QuerierServiceDiff<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['Diff']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['Diff']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['querier.v1.QuerierService']['Diff']['post']>[0]
            options: Parameters<(typeof client)['querier.v1.QuerierService']['Diff']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuerierV1QuerierServiceDiffMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuerierV1QuerierServiceGetProfileStatsMutationKey() {
  return [
    'querier.v1.QuerierService',
    '/querier.v1.QuerierService/GetProfileStats',
    'POST',
  ] as const
}

export function getPostQuerierV1QuerierServiceGetProfileStatsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']>[0]
      options: Parameters<
        (typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuerierV1QuerierServiceGetProfileStatsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['querier.v1.QuerierService'].GetProfileStats.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostQuerierV1QuerierServiceGetProfileStats<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['GetProfileStats']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuerierV1QuerierServiceGetProfileStatsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuerierV1QuerierServiceLabelNamesMutationKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/LabelNames', 'POST'] as const
}

export function getPostQuerierV1QuerierServiceLabelNamesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['LabelNames']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['LabelNames']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['LabelNames']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['LabelNames']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuerierV1QuerierServiceLabelNamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['querier.v1.QuerierService'].LabelNames.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostQuerierV1QuerierServiceLabelNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['LabelNames']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['LabelNames']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['querier.v1.QuerierService']['LabelNames']['post']>[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['LabelNames']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuerierV1QuerierServiceLabelNamesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuerierV1QuerierServiceLabelValuesMutationKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/LabelValues', 'POST'] as const
}

export function getPostQuerierV1QuerierServiceLabelValuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['LabelValues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['LabelValues']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['LabelValues']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['LabelValues']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuerierV1QuerierServiceLabelValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['querier.v1.QuerierService'].LabelValues.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostQuerierV1QuerierServiceLabelValues<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['LabelValues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['querier.v1.QuerierService']['LabelValues']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['querier.v1.QuerierService']['LabelValues']['post']>[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['LabelValues']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuerierV1QuerierServiceLabelValuesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuerierV1QuerierServiceProfileTypesMutationKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/ProfileTypes', 'POST'] as const
}

export function getPostQuerierV1QuerierServiceProfileTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuerierV1QuerierServiceProfileTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['querier.v1.QuerierService'].ProfileTypes.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostQuerierV1QuerierServiceProfileTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['ProfileTypes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuerierV1QuerierServiceProfileTypesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuerierV1QuerierServiceQueryAnomaliesMutationKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/QueryAnomalies', 'POST'] as const
}

export function getPostQuerierV1QuerierServiceQueryAnomaliesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuerierV1QuerierServiceQueryAnomaliesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['querier.v1.QuerierService'].QueryAnomalies.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostQuerierV1QuerierServiceQueryAnomalies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['QueryAnomalies']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuerierV1QuerierServiceQueryAnomaliesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuerierV1QuerierServiceSelectHeatmapMutationKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/SelectHeatmap', 'POST'] as const
}

export function getPostQuerierV1QuerierServiceSelectHeatmapMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuerierV1QuerierServiceSelectHeatmapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['querier.v1.QuerierService'].SelectHeatmap.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostQuerierV1QuerierServiceSelectHeatmap<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectHeatmap']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuerierV1QuerierServiceSelectHeatmapMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuerierV1QuerierServiceSelectMergeProfileMutationKey() {
  return [
    'querier.v1.QuerierService',
    '/querier.v1.QuerierService/SelectMergeProfile',
    'POST',
  ] as const
}

export function getPostQuerierV1QuerierServiceSelectMergeProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuerierV1QuerierServiceSelectMergeProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['querier.v1.QuerierService'].SelectMergeProfile.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostQuerierV1QuerierServiceSelectMergeProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectMergeProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuerierV1QuerierServiceSelectMergeProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuerierV1QuerierServiceSelectMergeSpanProfileMutationKey() {
  return [
    'querier.v1.QuerierService',
    '/querier.v1.QuerierService/SelectMergeSpanProfile',
    'POST',
  ] as const
}

export function getPostQuerierV1QuerierServiceSelectMergeSpanProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuerierV1QuerierServiceSelectMergeSpanProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['querier.v1.QuerierService'].SelectMergeSpanProfile.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostQuerierV1QuerierServiceSelectMergeSpanProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectMergeSpanProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuerierV1QuerierServiceSelectMergeSpanProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuerierV1QuerierServiceSelectMergeStacktracesMutationKey() {
  return [
    'querier.v1.QuerierService',
    '/querier.v1.QuerierService/SelectMergeStacktraces',
    'POST',
  ] as const
}

export function getPostQuerierV1QuerierServiceSelectMergeStacktracesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']
      >[0]
      options: Parameters<
        (typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuerierV1QuerierServiceSelectMergeStacktracesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['querier.v1.QuerierService'].SelectMergeStacktraces.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostQuerierV1QuerierServiceSelectMergeStacktraces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectMergeStacktraces']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuerierV1QuerierServiceSelectMergeStacktracesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuerierV1QuerierServiceSelectSeriesMutationKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/SelectSeries', 'POST'] as const
}

export function getPostQuerierV1QuerierServiceSelectSeriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['SelectSeries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['SelectSeries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['SelectSeries']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['SelectSeries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuerierV1QuerierServiceSelectSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['querier.v1.QuerierService'].SelectSeries.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostQuerierV1QuerierServiceSelectSeries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['querier.v1.QuerierService']['SelectSeries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['querier.v1.QuerierService']['SelectSeries']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectSeries']['post']
            >[0]
            options: Parameters<
              (typeof client)['querier.v1.QuerierService']['SelectSeries']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuerierV1QuerierServiceSelectSeriesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuerierV1QuerierServiceSeriesMutationKey() {
  return ['querier.v1.QuerierService', '/querier.v1.QuerierService/Series', 'POST'] as const
}

export function getPostQuerierV1QuerierServiceSeriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['Series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['Series']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['querier.v1.QuerierService']['Series']['post']>[0]
      options: Parameters<(typeof client)['querier.v1.QuerierService']['Series']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuerierV1QuerierServiceSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['querier.v1.QuerierService'].Series.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuerierV1QuerierServiceSeries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['Series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['querier.v1.QuerierService']['Series']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['querier.v1.QuerierService']['Series']['post']>[0]
            options: Parameters<(typeof client)['querier.v1.QuerierService']['Series']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuerierV1QuerierServiceSeriesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
