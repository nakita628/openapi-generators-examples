import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getIngesterV1IngesterServiceKey() {
  return ['ingester.v1.IngesterService'] as const
}

export function getPostIngesterV1IngesterServiceBlockMetadataMutationKey() {
  return [
    'ingester.v1.IngesterService',
    '/ingester.v1.IngesterService/BlockMetadata',
    'POST',
  ] as const
}

export function getPostIngesterV1IngesterServiceBlockMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']>[0]
      options: Parameters<
        (typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIngesterV1IngesterServiceBlockMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ingester.v1.IngesterService'].BlockMetadata.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostIngesterV1IngesterServiceBlockMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['ingester.v1.IngesterService']['BlockMetadata']['post']
            >[1]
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
  const mutationDefaults = getPostIngesterV1IngesterServiceBlockMetadataMutationOptions<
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

export function getPostIngesterV1IngesterServiceFlushMutationKey() {
  return ['ingester.v1.IngesterService', '/ingester.v1.IngesterService/Flush', 'POST'] as const
}

export function getPostIngesterV1IngesterServiceFlushMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>[0]
      options: Parameters<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIngesterV1IngesterServiceFlushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ingester.v1.IngesterService'].Flush.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIngesterV1IngesterServiceFlush<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>[0]
            options: Parameters<(typeof client)['ingester.v1.IngesterService']['Flush']['post']>[1]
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
  const mutationDefaults = getPostIngesterV1IngesterServiceFlushMutationOptions<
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

export function getPostIngesterV1IngesterServiceGetBlockStatsMutationKey() {
  return [
    'ingester.v1.IngesterService',
    '/ingester.v1.IngesterService/GetBlockStats',
    'POST',
  ] as const
}

export function getPostIngesterV1IngesterServiceGetBlockStatsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']>[0]
      options: Parameters<
        (typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIngesterV1IngesterServiceGetBlockStatsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ingester.v1.IngesterService'].GetBlockStats.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostIngesterV1IngesterServiceGetBlockStats<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']
            >[0]
            options: Parameters<
              (typeof client)['ingester.v1.IngesterService']['GetBlockStats']['post']
            >[1]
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
  const mutationDefaults = getPostIngesterV1IngesterServiceGetBlockStatsMutationOptions<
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

export function getPostIngesterV1IngesterServiceGetProfileStatsMutationKey() {
  return [
    'ingester.v1.IngesterService',
    '/ingester.v1.IngesterService/GetProfileStats',
    'POST',
  ] as const
}

export function getPostIngesterV1IngesterServiceGetProfileStatsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']>[0]
      options: Parameters<
        (typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIngesterV1IngesterServiceGetProfileStatsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ingester.v1.IngesterService'].GetProfileStats.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostIngesterV1IngesterServiceGetProfileStats<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']
            >[0]
            options: Parameters<
              (typeof client)['ingester.v1.IngesterService']['GetProfileStats']['post']
            >[1]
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
  const mutationDefaults = getPostIngesterV1IngesterServiceGetProfileStatsMutationOptions<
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

export function getPostIngesterV1IngesterServiceLabelNamesMutationKey() {
  return ['ingester.v1.IngesterService', '/ingester.v1.IngesterService/LabelNames', 'POST'] as const
}

export function getPostIngesterV1IngesterServiceLabelNamesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['LabelNames']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['LabelNames']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['LabelNames']['post']>[0]
      options: Parameters<(typeof client)['ingester.v1.IngesterService']['LabelNames']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIngesterV1IngesterServiceLabelNamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ingester.v1.IngesterService'].LabelNames.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostIngesterV1IngesterServiceLabelNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['LabelNames']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['ingester.v1.IngesterService']['LabelNames']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['ingester.v1.IngesterService']['LabelNames']['post']
            >[0]
            options: Parameters<
              (typeof client)['ingester.v1.IngesterService']['LabelNames']['post']
            >[1]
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
  const mutationDefaults = getPostIngesterV1IngesterServiceLabelNamesMutationOptions<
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

export function getPostIngesterV1IngesterServiceLabelValuesMutationKey() {
  return [
    'ingester.v1.IngesterService',
    '/ingester.v1.IngesterService/LabelValues',
    'POST',
  ] as const
}

export function getPostIngesterV1IngesterServiceLabelValuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['LabelValues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['LabelValues']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['LabelValues']['post']>[0]
      options: Parameters<(typeof client)['ingester.v1.IngesterService']['LabelValues']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIngesterV1IngesterServiceLabelValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ingester.v1.IngesterService'].LabelValues.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostIngesterV1IngesterServiceLabelValues<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['LabelValues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['ingester.v1.IngesterService']['LabelValues']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['ingester.v1.IngesterService']['LabelValues']['post']
            >[0]
            options: Parameters<
              (typeof client)['ingester.v1.IngesterService']['LabelValues']['post']
            >[1]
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
  const mutationDefaults = getPostIngesterV1IngesterServiceLabelValuesMutationOptions<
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

export function getPostIngesterV1IngesterServiceProfileTypesMutationKey() {
  return [
    'ingester.v1.IngesterService',
    '/ingester.v1.IngesterService/ProfileTypes',
    'POST',
  ] as const
}

export function getPostIngesterV1IngesterServiceProfileTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']>[0]
      options: Parameters<(typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIngesterV1IngesterServiceProfileTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ingester.v1.IngesterService'].ProfileTypes.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostIngesterV1IngesterServiceProfileTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['ingester.v1.IngesterService']['ProfileTypes']['post']
            >[1]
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
  const mutationDefaults = getPostIngesterV1IngesterServiceProfileTypesMutationOptions<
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

export function getPostIngesterV1IngesterServicePushMutationKey() {
  return ['ingester.v1.IngesterService', '/ingester.v1.IngesterService/Push', 'POST'] as const
}

export function getPostIngesterV1IngesterServicePushMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Push']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Push']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['Push']['post']>[0]
      options: Parameters<(typeof client)['ingester.v1.IngesterService']['Push']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIngesterV1IngesterServicePushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ingester.v1.IngesterService'].Push.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIngesterV1IngesterServicePush<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Push']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Push']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['ingester.v1.IngesterService']['Push']['post']>[0]
            options: Parameters<(typeof client)['ingester.v1.IngesterService']['Push']['post']>[1]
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
  const mutationDefaults = getPostIngesterV1IngesterServicePushMutationOptions<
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

export function getPostIngesterV1IngesterServiceSeriesMutationKey() {
  return ['ingester.v1.IngesterService', '/ingester.v1.IngesterService/Series', 'POST'] as const
}

export function getPostIngesterV1IngesterServiceSeriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Series']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['ingester.v1.IngesterService']['Series']['post']>[0]
      options: Parameters<(typeof client)['ingester.v1.IngesterService']['Series']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIngesterV1IngesterServiceSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ingester.v1.IngesterService'].Series.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIngesterV1IngesterServiceSeries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['ingester.v1.IngesterService']['Series']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['ingester.v1.IngesterService']['Series']['post']>[0]
            options: Parameters<(typeof client)['ingester.v1.IngesterService']['Series']['post']>[1]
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
  const mutationDefaults = getPostIngesterV1IngesterServiceSeriesMutationOptions<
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
