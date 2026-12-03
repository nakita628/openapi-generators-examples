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

export function getFeatureFlagsKey() {
  return ['feature-flags'] as const
}

export function getFeatureFlags202609AppIdFlagsAllQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
) {
  return ['feature-flags', '/feature-flags/2026-09/{appId}/flags/all', toValue(params)] as const
}

export function getFeatureFlags202609AppIdFlagsAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']['all']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getFeatureFlags202609AppIdFlagsAllQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['feature-flags']
        ['2026-09'](toValue(params))
        .flags.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFeatureFlags202609AppIdFlagsAll<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']['all']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']['all']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']['all']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']['all']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFeatureFlags202609AppIdFlagsAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']['all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFeatureFlags202609AppIdFlagsAllQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](toValue(params))
          .flags.all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFeatureFlags202609AppIdFlagsFlagNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
) {
  return [
    'feature-flags',
    '/feature-flags/2026-09/{appId}/flags/{flagName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFeatureFlags202609AppIdFlagsFlagNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getFeatureFlags202609AppIdFlagsFlagNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['feature-flags']
        ['2026-09'](toValue(params))
        .flags(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFeatureFlags202609AppIdFlagsFlagName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFeatureFlags202609AppIdFlagsFlagNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFeatureFlags202609AppIdFlagsFlagNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](toValue(params))
          .flags(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutFeatureFlags202609AppIdFlagsFlagNameMutationKey() {
  return ['feature-flags', '/feature-flags/2026-09/{appId}/flags/{flagName}', 'PUT'] as const
}

export function getPutFeatureFlags202609AppIdFlagsFlagNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFeatureFlags202609AppIdFlagsFlagNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['feature-flags']
        ['2026-09'](toValue(params))
        .flags(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFeatureFlags202609AppIdFlagsFlagName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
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
  const mutationDefaults = getPutFeatureFlags202609AppIdFlagsFlagNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFeatureFlags202609AppIdFlagsFlagNameMutationKey() {
  return ['feature-flags', '/feature-flags/2026-09/{appId}/flags/{flagName}', 'DELETE'] as const
}

export function getDeleteFeatureFlags202609AppIdFlagsFlagNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFeatureFlags202609AppIdFlagsFlagNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['feature-flags']
        ['2026-09'](toValue(params))
        .flags(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFeatureFlags202609AppIdFlagsFlagName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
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
  const mutationDefaults = getDeleteFeatureFlags202609AppIdFlagsFlagNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFeatureFlags202609AppIdFlagsFlagNamePortalsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'feature-flags',
    '/feature-flags/2026-09/{appId}/flags/{flagName}/portals',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getFeatureFlags202609AppIdFlagsFlagNamePortalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFeatureFlags202609AppIdFlagsFlagNamePortalsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['feature-flags']
        ['2026-09'](toValue(params))
        .flags(toValue(params2))
        .portals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFeatureFlags202609AppIdFlagsFlagNamePortals<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
        >['portals']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
        >['portals']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                >['portals']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                >['portals']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFeatureFlags202609AppIdFlagsFlagNamePortalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFeatureFlags202609AppIdFlagsFlagNamePortalsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](toValue(params))
          .flags(toValue(params2))
          .portals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDeleteMutationKey() {
  return [
    'feature-flags',
    '/feature-flags/2026-09/{appId}/flags/{flagName}/portals/batch/delete',
    'POST',
  ] as const
}

export function getPostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
        >['portals']['batch']['delete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
          >['portals']['batch']['delete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
        >['portals']['batch']['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
        >['portals']['batch']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['feature-flags']
        ['2026-09'](toValue(params))
        .flags(toValue(params2))
        .portals.batch.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDelete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
        >['portals']['batch']['delete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                >['portals']['batch']['delete']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']['batch']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']['batch']['delete']['post']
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
  const mutationDefaults =
    getPostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDeleteMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsertMutationKey() {
  return [
    'feature-flags',
    '/feature-flags/2026-09/{appId}/flags/{flagName}/portals/batch/upsert',
    'POST',
  ] as const
}

export function getPostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
        >['portals']['batch']['upsert']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
          >['portals']['batch']['upsert']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
        >['portals']['batch']['upsert']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
        >['portals']['batch']['upsert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['feature-flags']
        ['2026-09'](toValue(params))
        .flags(toValue(params2))
        .portals.batch.upsert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
        >['portals']['batch']['upsert']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                >['portals']['batch']['upsert']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']['batch']['upsert']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']['batch']['upsert']['post']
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
  const mutationDefaults =
    getPostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsertMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
    >[0]
  >,
) {
  return [
    'feature-flags',
    '/feature-flags/2026-09/{appId}/flags/{flagName}/portals/{portalId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['feature-flags']
        ['2026-09'](toValue(params))
        .flags(toValue(params2))
        .portals(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                  >['portals']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                  >['portals']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](toValue(params))
          .flags(toValue(params2))
          .portals(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdMutationKey() {
  return [
    'feature-flags',
    '/feature-flags/2026-09/{appId}/flags/{flagName}/portals/{portalId}',
    'PUT',
  ] as const
}

export function getPutFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['feature-flags']
        ['2026-09'](toValue(params))
        .flags(toValue(params2))
        .portals(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                  >['portals']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                >['portals']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                >['portals']
              >['put']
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
  const mutationDefaults = getPutFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdMutationKey() {
  return [
    'feature-flags',
    '/feature-flags/2026-09/{appId}/flags/{flagName}/portals/{portalId}',
    'DELETE',
  ] as const
}

export function getDeleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['feature-flags']
        ['2026-09'](toValue(params))
        .flags(toValue(params2))
        .portals(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['feature-flags']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                  >['portals']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                >['portals']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                >['portals']
              >['delete']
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
  const mutationDefaults =
    getDeleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
