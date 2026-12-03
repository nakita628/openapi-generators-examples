import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getStoregatewayV1StoreGatewayServiceKey() {
  return ['storegateway.v1.StoreGatewayService'] as const
}

export function getPostStoregatewayV1StoreGatewayServiceBlockMetadataMutationKey() {
  return [
    'storegateway.v1.StoreGatewayService',
    '/storegateway.v1.StoreGatewayService/BlockMetadata',
    'POST',
  ] as const
}

export function getPostStoregatewayV1StoreGatewayServiceBlockMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoregatewayV1StoreGatewayServiceBlockMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'storegateway.v1.StoreGatewayService'
      ].BlockMetadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStoregatewayV1StoreGatewayServiceBlockMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']>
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
                (typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['BlockMetadata']['post']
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
    const mutationDefaults = getPostStoregatewayV1StoreGatewayServiceBlockMetadataMutationOptions<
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

export function getPostStoregatewayV1StoreGatewayServiceGetBlockStatsMutationKey() {
  return [
    'storegateway.v1.StoreGatewayService',
    '/storegateway.v1.StoreGatewayService/GetBlockStats',
    'POST',
  ] as const
}

export function getPostStoregatewayV1StoreGatewayServiceGetBlockStatsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']
      >[0]
      options: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoregatewayV1StoreGatewayServiceGetBlockStatsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'storegateway.v1.StoreGatewayService'
      ].GetBlockStats.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStoregatewayV1StoreGatewayServiceGetBlockStats<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']>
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
                (typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']
            >[0]
            options: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['GetBlockStats']['post']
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
    const mutationDefaults = getPostStoregatewayV1StoreGatewayServiceGetBlockStatsMutationOptions<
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

export function getPostStoregatewayV1StoreGatewayServiceLabelNamesMutationKey() {
  return [
    'storegateway.v1.StoreGatewayService',
    '/storegateway.v1.StoreGatewayService/LabelNames',
    'POST',
  ] as const
}

export function getPostStoregatewayV1StoreGatewayServiceLabelNamesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']
      >[0]
      options: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoregatewayV1StoreGatewayServiceLabelNamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['storegateway.v1.StoreGatewayService'].LabelNames.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostStoregatewayV1StoreGatewayServiceLabelNames<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']>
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
                (typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']
            >[0]
            options: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['LabelNames']['post']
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
    const mutationDefaults = getPostStoregatewayV1StoreGatewayServiceLabelNamesMutationOptions<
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

export function getPostStoregatewayV1StoreGatewayServiceLabelValuesMutationKey() {
  return [
    'storegateway.v1.StoreGatewayService',
    '/storegateway.v1.StoreGatewayService/LabelValues',
    'POST',
  ] as const
}

export function getPostStoregatewayV1StoreGatewayServiceLabelValuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']
      >[0]
      options: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoregatewayV1StoreGatewayServiceLabelValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['storegateway.v1.StoreGatewayService'].LabelValues.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostStoregatewayV1StoreGatewayServiceLabelValues<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']>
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
                (typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']
            >[0]
            options: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['LabelValues']['post']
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
    const mutationDefaults = getPostStoregatewayV1StoreGatewayServiceLabelValuesMutationOptions<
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

export function getPostStoregatewayV1StoreGatewayServiceProfileTypesMutationKey() {
  return [
    'storegateway.v1.StoreGatewayService',
    '/storegateway.v1.StoreGatewayService/ProfileTypes',
    'POST',
  ] as const
}

export function getPostStoregatewayV1StoreGatewayServiceProfileTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']
      >[0]
      options: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoregatewayV1StoreGatewayServiceProfileTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['storegateway.v1.StoreGatewayService'].ProfileTypes.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostStoregatewayV1StoreGatewayServiceProfileTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']>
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
                (typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['ProfileTypes']['post']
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
    const mutationDefaults = getPostStoregatewayV1StoreGatewayServiceProfileTypesMutationOptions<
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

export function getPostStoregatewayV1StoreGatewayServiceSeriesMutationKey() {
  return [
    'storegateway.v1.StoreGatewayService',
    '/storegateway.v1.StoreGatewayService/Series',
    'POST',
  ] as const
}

export function getPostStoregatewayV1StoreGatewayServiceSeriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']>[0]
      options: Parameters<
        (typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoregatewayV1StoreGatewayServiceSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['storegateway.v1.StoreGatewayService'].Series.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostStoregatewayV1StoreGatewayServiceSeries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']>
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
              ReturnType<(typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']
            >[0]
            options: Parameters<
              (typeof client)['storegateway.v1.StoreGatewayService']['Series']['post']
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
    const mutationDefaults = getPostStoregatewayV1StoreGatewayServiceSeriesMutationOptions<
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
