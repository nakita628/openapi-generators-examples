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

export function get_20200531Key() {
  return ['2020-05-31'] as const
}

export function getPut20200531DistributionTargetDistributionIdAssociateAliasAliasMutationKey() {
  return [
    '2020-05-31',
    '/2020-05-31/distribution/{TargetDistributionId}/associate-alias#Alias',
    'PUT',
  ] as const
}

export function getPut20200531DistributionTargetDistributionIdAssociateAliasAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distribution']>['associate-alias#Alias']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['associate-alias#Alias']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['distribution']>['associate-alias#Alias']['put']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['2020-05-31']['distribution']>['associate-alias#Alias']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200531DistributionTargetDistributionIdAssociateAliasAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        .distribution(toValue(params))
        ['associate-alias#Alias'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200531DistributionTargetDistributionIdAssociateAliasAlias<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distribution']>['associate-alias#Alias']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['distribution']
                >['associate-alias#Alias']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['distribution']
              >['associate-alias#Alias']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['distribution']
              >['associate-alias#Alias']['put']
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
    getPut20200531DistributionTargetDistributionIdAssociateAliasAliasMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20200531DistributionPrimaryDistributionIdCopyMutationKey() {
  return ['2020-05-31', '/2020-05-31/distribution/{PrimaryDistributionId}/copy', 'POST'] as const
}

export function getPost20200531DistributionPrimaryDistributionIdCopyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531DistributionPrimaryDistributionIdCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        .distribution(toValue(params))
        .copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531DistributionPrimaryDistributionIdCopy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']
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
  const mutationDefaults = getPost20200531DistributionPrimaryDistributionIdCopyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531CachePolicyQueryKey(
  options?: Parameters<(typeof client)['2020-05-31']['cache-policy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/cache-policy', keyArgs] as const
}

export function get20200531CachePolicyQueryOptions(
  options?: Parameters<(typeof client)['2020-05-31']['cache-policy']['get']>[0],
) {
  return {
    queryKey: get20200531CachePolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']['cache-policy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200531CachePolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531CachePolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-05-31']['cache-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531CachePolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']['cache-policy'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531CachePolicyMutationKey() {
  return ['2020-05-31', '/2020-05-31/cache-policy', 'POST'] as const
}

export function getPost20200531CachePolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['cache-policy']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['cache-policy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531CachePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['cache-policy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531CachePolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-05-31']['cache-policy']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['cache-policy']['post']>[1]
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
  const mutationDefaults = getPost20200531CachePolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531OriginAccessIdentityCloudfrontQueryKey(
  options?: Parameters<
    (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/origin-access-identity/cloudfront', keyArgs] as const
}

export function get20200531OriginAccessIdentityCloudfrontQueryOptions(
  options?: Parameters<
    (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']
  >[0],
) {
  return {
    queryKey: get20200531OriginAccessIdentityCloudfrontQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']['origin-access-identity'].cloudfront.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200531OriginAccessIdentityCloudfront<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531OriginAccessIdentityCloudfrontQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531OriginAccessIdentityCloudfrontQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']['origin-access-identity'].cloudfront.get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531OriginAccessIdentityCloudfrontMutationKey() {
  return ['2020-05-31', '/2020-05-31/origin-access-identity/cloudfront', 'POST'] as const
}

export function getPost20200531OriginAccessIdentityCloudfrontMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']
      >[0]
      options?: Parameters<
        (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531OriginAccessIdentityCloudfrontMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['origin-access-identity'].cloudfront.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531OriginAccessIdentityCloudfront<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']>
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
              ReturnType<
                (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']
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
  const mutationDefaults = getPost20200531OriginAccessIdentityCloudfrontMutationOptions<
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

export function get20200531ContinuousDeploymentPolicyQueryKey(
  options?: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/continuous-deployment-policy', keyArgs] as const
}

export function get20200531ContinuousDeploymentPolicyQueryOptions(
  options?: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>[0],
) {
  return {
    queryKey: get20200531ContinuousDeploymentPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']['continuous-deployment-policy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200531ContinuousDeploymentPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531ContinuousDeploymentPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531ContinuousDeploymentPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']['continuous-deployment-policy'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531ContinuousDeploymentPolicyMutationKey() {
  return ['2020-05-31', '/2020-05-31/continuous-deployment-policy', 'POST'] as const
}

export function getPost20200531ContinuousDeploymentPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531ContinuousDeploymentPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['continuous-deployment-policy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531ContinuousDeploymentPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['post']>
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
              ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2020-05-31']['continuous-deployment-policy']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2020-05-31']['continuous-deployment-policy']['post']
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
  const mutationDefaults = getPost20200531ContinuousDeploymentPolicyMutationOptions<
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

export function get20200531DistributionQueryKey(
  options?: Parameters<(typeof client)['2020-05-31']['distribution']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/distribution', keyArgs] as const
}

export function get20200531DistributionQueryOptions(
  options?: Parameters<(typeof client)['2020-05-31']['distribution']['get']>[0],
) {
  return {
    queryKey: get20200531DistributionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31'].distribution.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200531Distribution<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531DistributionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-05-31']['distribution']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531DistributionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31'].distribution.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531DistributionMutationKey() {
  return ['2020-05-31', '/2020-05-31/distribution', 'POST'] as const
}

export function getPost20200531DistributionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['distribution']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['distribution']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531DistributionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31'].distribution.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531Distribution<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-05-31']['distribution']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['distribution']['post']>[1]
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
  const mutationDefaults = getPost20200531DistributionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20200531DistributionWithTagsMutationKey() {
  return ['2020-05-31', '/2020-05-31/distribution#WithTags', 'POST'] as const
}

export function getPost20200531DistributionWithTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['distribution#WithTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['distribution#WithTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['distribution#WithTags']['post']>[0]
      options: Parameters<(typeof client)['2020-05-31']['distribution#WithTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531DistributionWithTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['distribution#WithTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531DistributionWithTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['distribution#WithTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['distribution#WithTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-05-31']['distribution#WithTags']['post']>[0]
            options: Parameters<(typeof client)['2020-05-31']['distribution#WithTags']['post']>[1]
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
  const mutationDefaults = getPost20200531DistributionWithTagsMutationOptions<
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

export function get20200531FieldLevelEncryptionQueryKey(
  options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/field-level-encryption', keyArgs] as const
}

export function get20200531FieldLevelEncryptionQueryOptions(
  options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['get']>[0],
) {
  return {
    queryKey: get20200531FieldLevelEncryptionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']['field-level-encryption'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200531FieldLevelEncryption<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531FieldLevelEncryptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531FieldLevelEncryptionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']['field-level-encryption'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531FieldLevelEncryptionMutationKey() {
  return ['2020-05-31', '/2020-05-31/field-level-encryption', 'POST'] as const
}

export function getPost20200531FieldLevelEncryptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531FieldLevelEncryptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['field-level-encryption'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531FieldLevelEncryption<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['post']>[1]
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
  const mutationDefaults = getPost20200531FieldLevelEncryptionMutationOptions<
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

export function get20200531FieldLevelEncryptionProfileQueryKey(
  options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/field-level-encryption-profile', keyArgs] as const
}

export function get20200531FieldLevelEncryptionProfileQueryOptions(
  options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>[0],
) {
  return {
    queryKey: get20200531FieldLevelEncryptionProfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']['field-level-encryption-profile'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200531FieldLevelEncryptionProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531FieldLevelEncryptionProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531FieldLevelEncryptionProfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']['field-level-encryption-profile'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531FieldLevelEncryptionProfileMutationKey() {
  return ['2020-05-31', '/2020-05-31/field-level-encryption-profile', 'POST'] as const
}

export function getPost20200531FieldLevelEncryptionProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']['post']>[0]
      options?: Parameters<
        (typeof client)['2020-05-31']['field-level-encryption-profile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531FieldLevelEncryptionProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['field-level-encryption-profile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531FieldLevelEncryptionProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['post']>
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
              ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2020-05-31']['field-level-encryption-profile']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2020-05-31']['field-level-encryption-profile']['post']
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
  const mutationDefaults = getPost20200531FieldLevelEncryptionProfileMutationOptions<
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

export function get20200531FunctionQueryKey(
  options?: Parameters<(typeof client)['2020-05-31']['function']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/function', keyArgs] as const
}

export function get20200531FunctionQueryOptions(
  options?: Parameters<(typeof client)['2020-05-31']['function']['get']>[0],
) {
  return {
    queryKey: get20200531FunctionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31'].function.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200531Function<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-05-31']['function']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['function']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['function']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['function']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531FunctionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-05-31']['function']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531FunctionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31'].function.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531FunctionMutationKey() {
  return ['2020-05-31', '/2020-05-31/function', 'POST'] as const
}

export function getPost20200531FunctionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['function']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['function']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['function']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['function']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531FunctionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31'].function.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531Function<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['function']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['function']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-05-31']['function']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['function']['post']>[1]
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
  const mutationDefaults = getPost20200531FunctionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531DistributionDistributionIdInvalidationQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-05-31',
    '/2020-05-31/distribution/{DistributionId}/invalidation',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20200531DistributionDistributionIdInvalidationQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200531DistributionDistributionIdInvalidationQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        .distribution(toValue(params))
        .invalidation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531DistributionDistributionIdInvalidation<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531DistributionDistributionIdInvalidationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200531DistributionDistributionIdInvalidationQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          .distribution(toValue(params))
          .invalidation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531DistributionDistributionIdInvalidationMutationKey() {
  return ['2020-05-31', '/2020-05-31/distribution/{DistributionId}/invalidation', 'POST'] as const
}

export function getPost20200531DistributionDistributionIdInvalidationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531DistributionDistributionIdInvalidationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        .distribution(toValue(params))
        .invalidation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531DistributionDistributionIdInvalidation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']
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
  const mutationDefaults = getPost20200531DistributionDistributionIdInvalidationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531KeyGroupQueryKey(
  options?: Parameters<(typeof client)['2020-05-31']['key-group']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/key-group', keyArgs] as const
}

export function get20200531KeyGroupQueryOptions(
  options?: Parameters<(typeof client)['2020-05-31']['key-group']['get']>[0],
) {
  return {
    queryKey: get20200531KeyGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']['key-group'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200531KeyGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531KeyGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-05-31']['key-group']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531KeyGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']['key-group'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531KeyGroupMutationKey() {
  return ['2020-05-31', '/2020-05-31/key-group', 'POST'] as const
}

export function getPost20200531KeyGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['key-group']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['key-group']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531KeyGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['key-group'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531KeyGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-05-31']['key-group']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['key-group']['post']>[1]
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
  const mutationDefaults = getPost20200531KeyGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531DistributionsDistributionIdMonitoringSubscriptionIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distributions']>[0]>,
) {
  return [
    '2020-05-31',
    '/2020-05-31/distributions/{DistributionId}/monitoring-subscription/',
    toValue(params),
  ] as const
}

export function get20200531DistributionsDistributionIdMonitoringSubscriptionIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distributions']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributions']>['monitoring-subscription']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200531DistributionsDistributionIdMonitoringSubscriptionIndexQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        .distributions(toValue(params))
        ['monitoring-subscription'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531DistributionsDistributionIdMonitoringSubscriptionIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distributions']>['monitoring-subscription']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distributions']>['monitoring-subscription']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distributions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['distributions']
                >['monitoring-subscription']['get']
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
                  (typeof client)['2020-05-31']['distributions']
                >['monitoring-subscription']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof get20200531DistributionsDistributionIdMonitoringSubscriptionIndexQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributions']>['monitoring-subscription']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200531DistributionsDistributionIdMonitoringSubscriptionIndexQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          .distributions(toValue(params))
          ['monitoring-subscription'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531DistributionsDistributionIdMonitoringSubscriptionIndexMutationKey() {
  return [
    '2020-05-31',
    '/2020-05-31/distributions/{DistributionId}/monitoring-subscription/',
    'POST',
  ] as const
}

export function getPost20200531DistributionsDistributionIdMonitoringSubscriptionIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2020-05-31']['distributions']
        >['monitoring-subscription']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distributions']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2020-05-31']['distributions']
          >['monitoring-subscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client)['2020-05-31']['distributions']
        >['monitoring-subscription']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client)['2020-05-31']['distributions']
        >['monitoring-subscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531DistributionsDistributionIdMonitoringSubscriptionIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        .distributions(toValue(params))
        ['monitoring-subscription'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531DistributionsDistributionIdMonitoringSubscriptionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2020-05-31']['distributions']
        >['monitoring-subscription']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distributions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['distributions']
                >['monitoring-subscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['distributions']
              >['monitoring-subscription']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['distributions']
              >['monitoring-subscription']['post']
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
    getPost20200531DistributionsDistributionIdMonitoringSubscriptionIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20200531DistributionsDistributionIdMonitoringSubscriptionIndexMutationKey() {
  return [
    '2020-05-31',
    '/2020-05-31/distributions/{DistributionId}/monitoring-subscription/',
    'DELETE',
  ] as const
}

export function getDelete20200531DistributionsDistributionIdMonitoringSubscriptionIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2020-05-31']['distributions']
        >['monitoring-subscription']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distributions']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2020-05-31']['distributions']
          >['monitoring-subscription']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client)['2020-05-31']['distributions']
        >['monitoring-subscription']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client)['2020-05-31']['distributions']
        >['monitoring-subscription']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDelete20200531DistributionsDistributionIdMonitoringSubscriptionIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        .distributions(toValue(params))
        ['monitoring-subscription'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200531DistributionsDistributionIdMonitoringSubscriptionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2020-05-31']['distributions']
        >['monitoring-subscription']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distributions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['distributions']
                >['monitoring-subscription']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['distributions']
              >['monitoring-subscription']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['distributions']
              >['monitoring-subscription']['delete']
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
    getDelete20200531DistributionsDistributionIdMonitoringSubscriptionIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531OriginAccessControlQueryKey(
  options?: Parameters<(typeof client)['2020-05-31']['origin-access-control']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/origin-access-control', keyArgs] as const
}

export function get20200531OriginAccessControlQueryOptions(
  options?: Parameters<(typeof client)['2020-05-31']['origin-access-control']['get']>[0],
) {
  return {
    queryKey: get20200531OriginAccessControlQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']['origin-access-control'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200531OriginAccessControl<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531OriginAccessControlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-05-31']['origin-access-control']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531OriginAccessControlQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']['origin-access-control'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531OriginAccessControlMutationKey() {
  return ['2020-05-31', '/2020-05-31/origin-access-control', 'POST'] as const
}

export function getPost20200531OriginAccessControlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['origin-access-control']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['origin-access-control']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531OriginAccessControlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['origin-access-control'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531OriginAccessControl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-05-31']['origin-access-control']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['origin-access-control']['post']>[1]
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
  const mutationDefaults = getPost20200531OriginAccessControlMutationOptions<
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

export function get20200531OriginRequestPolicyQueryKey(
  options?: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/origin-request-policy', keyArgs] as const
}

export function get20200531OriginRequestPolicyQueryOptions(
  options?: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['get']>[0],
) {
  return {
    queryKey: get20200531OriginRequestPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']['origin-request-policy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200531OriginRequestPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531OriginRequestPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531OriginRequestPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']['origin-request-policy'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531OriginRequestPolicyMutationKey() {
  return ['2020-05-31', '/2020-05-31/origin-request-policy', 'POST'] as const
}

export function getPost20200531OriginRequestPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531OriginRequestPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['origin-request-policy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531OriginRequestPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['post']>[1]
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
  const mutationDefaults = getPost20200531OriginRequestPolicyMutationOptions<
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

export function get20200531PublicKeyQueryKey(
  options?: Parameters<(typeof client)['2020-05-31']['public-key']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/public-key', keyArgs] as const
}

export function get20200531PublicKeyQueryOptions(
  options?: Parameters<(typeof client)['2020-05-31']['public-key']['get']>[0],
) {
  return {
    queryKey: get20200531PublicKeyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']['public-key'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200531PublicKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531PublicKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-05-31']['public-key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531PublicKeyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']['public-key'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531PublicKeyMutationKey() {
  return ['2020-05-31', '/2020-05-31/public-key', 'POST'] as const
}

export function getPost20200531PublicKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['public-key']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['public-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531PublicKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['public-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531PublicKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-05-31']['public-key']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['public-key']['post']>[1]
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
  const mutationDefaults = getPost20200531PublicKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531RealtimeLogConfigQueryKey(
  options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/realtime-log-config', keyArgs] as const
}

export function get20200531RealtimeLogConfigQueryOptions(
  options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['get']>[0],
) {
  return {
    queryKey: get20200531RealtimeLogConfigQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']['realtime-log-config'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200531RealtimeLogConfig<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531RealtimeLogConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531RealtimeLogConfigQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']['realtime-log-config'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531RealtimeLogConfigMutationKey() {
  return ['2020-05-31', '/2020-05-31/realtime-log-config', 'POST'] as const
}

export function getPost20200531RealtimeLogConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531RealtimeLogConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['realtime-log-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531RealtimeLogConfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['post']>[1]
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
  const mutationDefaults = getPost20200531RealtimeLogConfigMutationOptions<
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

export function get20200531ResponseHeadersPolicyQueryKey(
  options?: Parameters<(typeof client)['2020-05-31']['response-headers-policy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/response-headers-policy', keyArgs] as const
}

export function get20200531ResponseHeadersPolicyQueryOptions(
  options?: Parameters<(typeof client)['2020-05-31']['response-headers-policy']['get']>[0],
) {
  return {
    queryKey: get20200531ResponseHeadersPolicyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']['response-headers-policy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200531ResponseHeadersPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531ResponseHeadersPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-05-31']['response-headers-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531ResponseHeadersPolicyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']['response-headers-policy'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531ResponseHeadersPolicyMutationKey() {
  return ['2020-05-31', '/2020-05-31/response-headers-policy', 'POST'] as const
}

export function getPost20200531ResponseHeadersPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['response-headers-policy']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['response-headers-policy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531ResponseHeadersPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['response-headers-policy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531ResponseHeadersPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-05-31']['response-headers-policy']['post']>[0]
            options?: Parameters<
              (typeof client)['2020-05-31']['response-headers-policy']['post']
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
  const mutationDefaults = getPost20200531ResponseHeadersPolicyMutationOptions<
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

export function get20200531StreamingDistributionQueryKey(
  options?: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/streaming-distribution', keyArgs] as const
}

export function get20200531StreamingDistributionQueryOptions(
  options?: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['get']>[0],
) {
  return {
    queryKey: get20200531StreamingDistributionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']['streaming-distribution'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200531StreamingDistribution<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531StreamingDistributionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531StreamingDistributionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']['streaming-distribution'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531StreamingDistributionMutationKey() {
  return ['2020-05-31', '/2020-05-31/streaming-distribution', 'POST'] as const
}

export function getPost20200531StreamingDistributionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531StreamingDistributionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['streaming-distribution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531StreamingDistribution<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['post']>[1]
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
  const mutationDefaults = getPost20200531StreamingDistributionMutationOptions<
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

export function getPost20200531StreamingDistributionWithTagsMutationKey() {
  return ['2020-05-31', '/2020-05-31/streaming-distribution#WithTags', 'POST'] as const
}

export function getPost20200531StreamingDistributionWithTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']>[0]
      options: Parameters<
        (typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531StreamingDistributionWithTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['streaming-distribution#WithTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531StreamingDistributionWithTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']>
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
              ReturnType<(typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']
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
  const mutationDefaults = getPost20200531StreamingDistributionWithTagsMutationOptions<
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

export function get20200531CachePolicyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['cache-policy']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/cache-policy/{Id}', toValue(params)] as const
}

export function get20200531CachePolicyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['cache-policy']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20200531CachePolicyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['cache-policy'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531CachePolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['cache-policy']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531CachePolicyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531CachePolicyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['cache-policy'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20200531CachePolicyIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/cache-policy/{Id}', 'PUT'] as const
}

export function getPut20200531CachePolicyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['cache-policy']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200531CachePolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['cache-policy'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200531CachePolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['cache-policy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']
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
  const mutationDefaults = getPut20200531CachePolicyIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20200531CachePolicyIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/cache-policy/{Id}', 'DELETE'] as const
}

export function getDelete20200531CachePolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['cache-policy']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200531CachePolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['cache-policy'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200531CachePolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['cache-policy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']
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
  const mutationDefaults = getDelete20200531CachePolicyIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531OriginAccessIdentityCloudfrontIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0]
  >,
) {
  return [
    '2020-05-31',
    '/2020-05-31/origin-access-identity/cloudfront/{Id}',
    toValue(params),
  ] as const
}

export function get20200531OriginAccessIdentityCloudfrontIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531OriginAccessIdentityCloudfrontIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']['origin-access-identity']
        .cloudfront(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531OriginAccessIdentityCloudfrontId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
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
                  (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531OriginAccessIdentityCloudfrontIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531OriginAccessIdentityCloudfrontIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']['origin-access-identity']
          .cloudfront(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20200531OriginAccessIdentityCloudfrontIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/origin-access-identity/cloudfront/{Id}', 'DELETE'] as const
}

export function getDelete20200531OriginAccessIdentityCloudfrontIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200531OriginAccessIdentityCloudfrontIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['origin-access-identity']
        .cloudfront(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200531OriginAccessIdentityCloudfrontId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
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
  const mutationDefaults = getDelete20200531OriginAccessIdentityCloudfrontIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531ContinuousDeploymentPolicyIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0]
  >,
) {
  return ['2020-05-31', '/2020-05-31/continuous-deployment-policy/{Id}', toValue(params)] as const
}

export function get20200531ContinuousDeploymentPolicyIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531ContinuousDeploymentPolicyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['continuous-deployment-policy'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531ContinuousDeploymentPolicyId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531ContinuousDeploymentPolicyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531ContinuousDeploymentPolicyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['continuous-deployment-policy'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20200531ContinuousDeploymentPolicyIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/continuous-deployment-policy/{Id}', 'PUT'] as const
}

export function getPut20200531ContinuousDeploymentPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200531ContinuousDeploymentPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['continuous-deployment-policy'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200531ContinuousDeploymentPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']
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
  const mutationDefaults = getPut20200531ContinuousDeploymentPolicyIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20200531ContinuousDeploymentPolicyIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/continuous-deployment-policy/{Id}', 'DELETE'] as const
}

export function getDelete20200531ContinuousDeploymentPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200531ContinuousDeploymentPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['continuous-deployment-policy'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200531ContinuousDeploymentPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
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
  const mutationDefaults = getDelete20200531ContinuousDeploymentPolicyIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531DistributionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/distribution/{Id}', toValue(params)] as const
}

export function get20200531DistributionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20200531DistributionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        .distribution(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531DistributionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531DistributionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531DistributionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          .distribution(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20200531DistributionIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/distribution/{Id}', 'DELETE'] as const
}

export function getDelete20200531DistributionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200531DistributionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        .distribution(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200531DistributionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']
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
  const mutationDefaults = getDelete20200531DistributionIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531FieldLevelEncryptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/field-level-encryption/{Id}', toValue(params)] as const
}

export function get20200531FieldLevelEncryptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531FieldLevelEncryptionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['field-level-encryption'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531FieldLevelEncryptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531FieldLevelEncryptionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531FieldLevelEncryptionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20200531FieldLevelEncryptionIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/field-level-encryption/{Id}', 'DELETE'] as const
}

export function getDelete20200531FieldLevelEncryptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200531FieldLevelEncryptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['field-level-encryption'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200531FieldLevelEncryptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']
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
  const mutationDefaults = getDelete20200531FieldLevelEncryptionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531FieldLevelEncryptionProfileIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0]
  >,
) {
  return ['2020-05-31', '/2020-05-31/field-level-encryption-profile/{Id}', toValue(params)] as const
}

export function get20200531FieldLevelEncryptionProfileIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531FieldLevelEncryptionProfileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['field-level-encryption-profile'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531FieldLevelEncryptionProfileId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531FieldLevelEncryptionProfileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531FieldLevelEncryptionProfileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption-profile'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20200531FieldLevelEncryptionProfileIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/field-level-encryption-profile/{Id}', 'DELETE'] as const
}

export function getDelete20200531FieldLevelEncryptionProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200531FieldLevelEncryptionProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['field-level-encryption-profile'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200531FieldLevelEncryptionProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['field-level-encryption-profile']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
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
  const mutationDefaults = getDelete20200531FieldLevelEncryptionProfileIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531KeyGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['key-group']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/key-group/{Id}', toValue(params)] as const
}

export function get20200531KeyGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['key-group']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20200531KeyGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['key-group'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531KeyGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['key-group']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531KeyGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531KeyGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['key-group'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20200531KeyGroupIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/key-group/{Id}', 'PUT'] as const
}

export function getPut20200531KeyGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['key-group']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200531KeyGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['key-group'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200531KeyGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['key-group']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>[1]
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
  const mutationDefaults = getPut20200531KeyGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20200531KeyGroupIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/key-group/{Id}', 'DELETE'] as const
}

export function getDelete20200531KeyGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['key-group']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200531KeyGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['key-group'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200531KeyGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['key-group']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']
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
  const mutationDefaults = getDelete20200531KeyGroupIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531OriginAccessControlIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/origin-access-control/{Id}', toValue(params)] as const
}

export function get20200531OriginAccessControlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531OriginAccessControlIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['origin-access-control'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531OriginAccessControlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531OriginAccessControlIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531OriginAccessControlIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['origin-access-control'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20200531OriginAccessControlIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/origin-access-control/{Id}', 'DELETE'] as const
}

export function getDelete20200531OriginAccessControlIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200531OriginAccessControlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['origin-access-control'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200531OriginAccessControlId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']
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
  const mutationDefaults = getDelete20200531OriginAccessControlIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531OriginRequestPolicyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/origin-request-policy/{Id}', toValue(params)] as const
}

export function get20200531OriginRequestPolicyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531OriginRequestPolicyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['origin-request-policy'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531OriginRequestPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531OriginRequestPolicyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531OriginRequestPolicyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['origin-request-policy'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20200531OriginRequestPolicyIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/origin-request-policy/{Id}', 'PUT'] as const
}

export function getPut20200531OriginRequestPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200531OriginRequestPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['origin-request-policy'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200531OriginRequestPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']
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
  const mutationDefaults = getPut20200531OriginRequestPolicyIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20200531OriginRequestPolicyIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/origin-request-policy/{Id}', 'DELETE'] as const
}

export function getDelete20200531OriginRequestPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200531OriginRequestPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['origin-request-policy'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200531OriginRequestPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']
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
  const mutationDefaults = getDelete20200531OriginRequestPolicyIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531PublicKeyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['public-key']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/public-key/{Id}', toValue(params)] as const
}

export function get20200531PublicKeyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['public-key']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2020-05-31']['public-key']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20200531PublicKeyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['public-key'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531PublicKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['public-key']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531PublicKeyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['public-key']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531PublicKeyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['public-key'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20200531PublicKeyIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/public-key/{Id}', 'DELETE'] as const
}

export function getDelete20200531PublicKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['public-key']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200531PublicKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['public-key'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200531PublicKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['public-key']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']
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
  const mutationDefaults = getDelete20200531PublicKeyIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20200531DeleteRealtimeLogConfigIndexMutationKey() {
  return ['2020-05-31', '/2020-05-31/delete-realtime-log-config/', 'POST'] as const
}

export function getPost20200531DeleteRealtimeLogConfigIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['delete-realtime-log-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['delete-realtime-log-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['delete-realtime-log-config']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['delete-realtime-log-config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531DeleteRealtimeLogConfigIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['delete-realtime-log-config'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531DeleteRealtimeLogConfigIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['delete-realtime-log-config']['post']>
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
              ReturnType<(typeof client)['2020-05-31']['delete-realtime-log-config']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-05-31']['delete-realtime-log-config']['post']>[0]
            options?: Parameters<
              (typeof client)['2020-05-31']['delete-realtime-log-config']['post']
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
  const mutationDefaults = getPost20200531DeleteRealtimeLogConfigIndexMutationOptions<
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

export function get20200531ResponseHeadersPolicyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/response-headers-policy/{Id}', toValue(params)] as const
}

export function get20200531ResponseHeadersPolicyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531ResponseHeadersPolicyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['response-headers-policy'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531ResponseHeadersPolicyId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531ResponseHeadersPolicyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531ResponseHeadersPolicyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['response-headers-policy'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20200531ResponseHeadersPolicyIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/response-headers-policy/{Id}', 'PUT'] as const
}

export function getPut20200531ResponseHeadersPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200531ResponseHeadersPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['response-headers-policy'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200531ResponseHeadersPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']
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
  const mutationDefaults = getPut20200531ResponseHeadersPolicyIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20200531ResponseHeadersPolicyIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/response-headers-policy/{Id}', 'DELETE'] as const
}

export function getDelete20200531ResponseHeadersPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200531ResponseHeadersPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['response-headers-policy'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200531ResponseHeadersPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']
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
  const mutationDefaults = getDelete20200531ResponseHeadersPolicyIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531StreamingDistributionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/streaming-distribution/{Id}', toValue(params)] as const
}

export function get20200531StreamingDistributionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531StreamingDistributionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['streaming-distribution'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531StreamingDistributionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531StreamingDistributionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531StreamingDistributionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['streaming-distribution'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20200531StreamingDistributionIdMutationKey() {
  return ['2020-05-31', '/2020-05-31/streaming-distribution/{Id}', 'DELETE'] as const
}

export function getDelete20200531StreamingDistributionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20200531StreamingDistributionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['streaming-distribution'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20200531StreamingDistributionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']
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
  const mutationDefaults = getDelete20200531StreamingDistributionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531FunctionNameDescribeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['function']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/function/{Name}/describe', toValue(params), keyArgs] as const
}

export function get20200531FunctionNameDescribeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['function']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']>[0],
) {
  return {
    queryKey: computed(() => get20200531FunctionNameDescribeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        .function(toValue(params))
        .describe.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531FunctionNameDescribe<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['function']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531FunctionNameDescribeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531FunctionNameDescribeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          .function(toValue(params))
          .describe.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200531CachePolicyIdConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['cache-policy']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/cache-policy/{Id}/config', toValue(params)] as const
}

export function get20200531CachePolicyIdConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['cache-policy']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['cache-policy']>['config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531CachePolicyIdConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['cache-policy'](toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531CachePolicyIdConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['cache-policy']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['config']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['config']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531CachePolicyIdConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['cache-policy']>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531CachePolicyIdConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['cache-policy'](toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200531OriginAccessIdentityCloudfrontIdConfigQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0]
  >,
) {
  return [
    '2020-05-31',
    '/2020-05-31/origin-access-identity/cloudfront/{Id}/config',
    toValue(params),
  ] as const
}

export function get20200531OriginAccessIdentityCloudfrontIdConfigQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
    >['config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531OriginAccessIdentityCloudfrontIdConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']['origin-access-identity']
        .cloudfront(toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531OriginAccessIdentityCloudfrontIdConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
        >['config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
        >['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
                >['config']['get']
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
                  (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
                >['config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531OriginAccessIdentityCloudfrontIdConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
      >['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531OriginAccessIdentityCloudfrontIdConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']['origin-access-identity']
          .cloudfront(toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20200531OriginAccessIdentityCloudfrontIdConfigMutationKey() {
  return ['2020-05-31', '/2020-05-31/origin-access-identity/cloudfront/{Id}/config', 'PUT'] as const
}

export function getPut20200531OriginAccessIdentityCloudfrontIdConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
        >['config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
          >['config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
        >['config']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
        >['config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200531OriginAccessIdentityCloudfrontIdConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['origin-access-identity']
        .cloudfront(toValue(params))
        .config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200531OriginAccessIdentityCloudfrontIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
        >['config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
                >['config']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
              >['config']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
              >['config']['put']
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
  const mutationDefaults = getPut20200531OriginAccessIdentityCloudfrontIdConfigMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531ContinuousDeploymentPolicyIdConfigQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0]
  >,
) {
  return [
    '2020-05-31',
    '/2020-05-31/continuous-deployment-policy/{Id}/config',
    toValue(params),
  ] as const
}

export function get20200531ContinuousDeploymentPolicyIdConfigQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531ContinuousDeploymentPolicyIdConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['continuous-deployment-policy'](toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531ContinuousDeploymentPolicyIdConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['continuous-deployment-policy']
                >['config']['get']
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
                  (typeof client)['2020-05-31']['continuous-deployment-policy']
                >['config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531ContinuousDeploymentPolicyIdConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531ContinuousDeploymentPolicyIdConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['continuous-deployment-policy'](toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200531DistributionIdConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/distribution/{Id}/config', toValue(params)] as const
}

export function get20200531DistributionIdConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531DistributionIdConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        .distribution(toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531DistributionIdConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531DistributionIdConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531DistributionIdConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          .distribution(toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20200531DistributionIdConfigMutationKey() {
  return ['2020-05-31', '/2020-05-31/distribution/{Id}/config', 'PUT'] as const
}

export function getPut20200531DistributionIdConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200531DistributionIdConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        .distribution(toValue(params))
        .config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200531DistributionIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']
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
  const mutationDefaults = getPut20200531DistributionIdConfigMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531FieldLevelEncryptionIdConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/field-level-encryption/{Id}/config', toValue(params)] as const
}

export function get20200531FieldLevelEncryptionIdConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531FieldLevelEncryptionIdConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['field-level-encryption'](toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531FieldLevelEncryptionIdConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531FieldLevelEncryptionIdConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531FieldLevelEncryptionIdConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption'](toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20200531FieldLevelEncryptionIdConfigMutationKey() {
  return ['2020-05-31', '/2020-05-31/field-level-encryption/{Id}/config', 'PUT'] as const
}

export function getPut20200531FieldLevelEncryptionIdConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200531FieldLevelEncryptionIdConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['field-level-encryption'](toValue(params))
        .config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200531FieldLevelEncryptionIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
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
  const mutationDefaults = getPut20200531FieldLevelEncryptionIdConfigMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531FieldLevelEncryptionProfileIdConfigQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0]
  >,
) {
  return [
    '2020-05-31',
    '/2020-05-31/field-level-encryption-profile/{Id}/config',
    toValue(params),
  ] as const
}

export function get20200531FieldLevelEncryptionProfileIdConfigQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531FieldLevelEncryptionProfileIdConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['field-level-encryption-profile'](toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531FieldLevelEncryptionProfileIdConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['field-level-encryption-profile']
                >['config']['get']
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
                  (typeof client)['2020-05-31']['field-level-encryption-profile']
                >['config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531FieldLevelEncryptionProfileIdConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531FieldLevelEncryptionProfileIdConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption-profile'](toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20200531FieldLevelEncryptionProfileIdConfigMutationKey() {
  return ['2020-05-31', '/2020-05-31/field-level-encryption-profile/{Id}/config', 'PUT'] as const
}

export function getPut20200531FieldLevelEncryptionProfileIdConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2020-05-31']['field-level-encryption-profile']
          >['config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200531FieldLevelEncryptionProfileIdConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['field-level-encryption-profile'](toValue(params))
        .config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200531FieldLevelEncryptionProfileIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['field-level-encryption-profile']
                >['config']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['field-level-encryption-profile']
              >['config']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['field-level-encryption-profile']
              >['config']['put']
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
  const mutationDefaults = getPut20200531FieldLevelEncryptionProfileIdConfigMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531FunctionNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['function']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2020-05-31']['function']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/function/{Name}', toValue(params), keyArgs] as const
}

export function get20200531FunctionNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['function']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2020-05-31']['function']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20200531FunctionNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        .function(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531FunctionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['function']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531FunctionNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['function']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531FunctionNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          .function(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200531DistributionDistributionIdInvalidationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']>[0]
  >,
) {
  return [
    '2020-05-31',
    '/2020-05-31/distribution/{DistributionId}/invalidation/{Id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get20200531DistributionDistributionIdInvalidationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200531DistributionDistributionIdInvalidationIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        .distribution(toValue(params))
        .invalidation(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531DistributionDistributionIdInvalidationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']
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
                  ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531DistributionDistributionIdInvalidationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200531DistributionDistributionIdInvalidationIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          .distribution(toValue(params))
          .invalidation(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200531KeyGroupIdConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['key-group']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/key-group/{Id}/config', toValue(params)] as const
}

export function get20200531KeyGroupIdConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['key-group']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['config']['get']>[0],
) {
  return {
    queryKey: computed(() => get20200531KeyGroupIdConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['key-group'](toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531KeyGroupIdConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['key-group']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['config']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['config']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531KeyGroupIdConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531KeyGroupIdConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['key-group'](toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200531OriginAccessControlIdConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/origin-access-control/{Id}/config', toValue(params)] as const
}

export function get20200531OriginAccessControlIdConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531OriginAccessControlIdConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['origin-access-control'](toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531OriginAccessControlIdConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531OriginAccessControlIdConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531OriginAccessControlIdConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['origin-access-control'](toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20200531OriginAccessControlIdConfigMutationKey() {
  return ['2020-05-31', '/2020-05-31/origin-access-control/{Id}/config', 'PUT'] as const
}

export function getPut20200531OriginAccessControlIdConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200531OriginAccessControlIdConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['origin-access-control'](toValue(params))
        .config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200531OriginAccessControlIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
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
  const mutationDefaults = getPut20200531OriginAccessControlIdConfigMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531OriginRequestPolicyIdConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/origin-request-policy/{Id}/config', toValue(params)] as const
}

export function get20200531OriginRequestPolicyIdConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531OriginRequestPolicyIdConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['origin-request-policy'](toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531OriginRequestPolicyIdConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['config']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531OriginRequestPolicyIdConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531OriginRequestPolicyIdConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['origin-request-policy'](toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200531PublicKeyIdConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['public-key']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/public-key/{Id}/config', toValue(params)] as const
}

export function get20200531PublicKeyIdConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['public-key']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['get']>[0],
) {
  return {
    queryKey: computed(() => get20200531PublicKeyIdConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['public-key'](toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531PublicKeyIdConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['public-key']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531PublicKeyIdConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531PublicKeyIdConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['public-key'](toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20200531PublicKeyIdConfigMutationKey() {
  return ['2020-05-31', '/2020-05-31/public-key/{Id}/config', 'PUT'] as const
}

export function getPut20200531PublicKeyIdConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['public-key']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200531PublicKeyIdConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['public-key'](toValue(params))
        .config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200531PublicKeyIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['public-key']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']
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
  const mutationDefaults = getPut20200531PublicKeyIdConfigMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20200531GetRealtimeLogConfigIndexMutationKey() {
  return ['2020-05-31', '/2020-05-31/get-realtime-log-config/', 'POST'] as const
}

export function getPost20200531GetRealtimeLogConfigIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['get-realtime-log-config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['get-realtime-log-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['get-realtime-log-config']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['get-realtime-log-config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531GetRealtimeLogConfigIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['get-realtime-log-config'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531GetRealtimeLogConfigIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['get-realtime-log-config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['get-realtime-log-config']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-05-31']['get-realtime-log-config']['post']>[0]
            options?: Parameters<
              (typeof client)['2020-05-31']['get-realtime-log-config']['post']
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
  const mutationDefaults = getPost20200531GetRealtimeLogConfigIndexMutationOptions<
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

export function get20200531ResponseHeadersPolicyIdConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/response-headers-policy/{Id}/config', toValue(params)] as const
}

export function get20200531ResponseHeadersPolicyIdConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531ResponseHeadersPolicyIdConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['response-headers-policy'](toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531ResponseHeadersPolicyIdConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['response-headers-policy']
                >['config']['get']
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
                  (typeof client)['2020-05-31']['response-headers-policy']
                >['config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531ResponseHeadersPolicyIdConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531ResponseHeadersPolicyIdConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['response-headers-policy'](toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200531StreamingDistributionIdConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0]>,
) {
  return ['2020-05-31', '/2020-05-31/streaming-distribution/{Id}/config', toValue(params)] as const
}

export function get20200531StreamingDistributionIdConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531StreamingDistributionIdConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        ['streaming-distribution'](toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531StreamingDistributionIdConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531StreamingDistributionIdConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20200531StreamingDistributionIdConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          ['streaming-distribution'](toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPut20200531StreamingDistributionIdConfigMutationKey() {
  return ['2020-05-31', '/2020-05-31/streaming-distribution/{Id}/config', 'PUT'] as const
}

export function getPut20200531StreamingDistributionIdConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200531StreamingDistributionIdConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        ['streaming-distribution'](toValue(params))
        .config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200531StreamingDistributionIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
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
  const mutationDefaults = getPut20200531StreamingDistributionIdConfigMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20200531ConflictingAliasDistributionIdAliasQueryKey(
  options: Parameters<
    (typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/conflicting-alias#DistributionId&Alias', keyArgs] as const
}

export function get20200531ConflictingAliasDistributionIdAliasQueryOptions(
  options: Parameters<
    (typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']
  >[0],
) {
  return {
    queryKey: get20200531ConflictingAliasDistributionIdAliasQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31'][
        'conflicting-alias#DistributionId&Alias'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531ConflictingAliasDistributionIdAlias<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531ConflictingAliasDistributionIdAliasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531ConflictingAliasDistributionIdAliasQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31'][
          'conflicting-alias#DistributionId&Alias'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200531DistributionsByCachePolicyIdCachePolicyIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-05-31',
    '/2020-05-31/distributionsByCachePolicyId/{CachePolicyId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20200531DistributionsByCachePolicyIdCachePolicyIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200531DistributionsByCachePolicyIdCachePolicyIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        .distributionsByCachePolicyId(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531DistributionsByCachePolicyIdCachePolicyId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531DistributionsByCachePolicyIdCachePolicyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200531DistributionsByCachePolicyIdCachePolicyIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          .distributionsByCachePolicyId(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200531DistributionsByKeyGroupIdKeyGroupIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-05-31',
    '/2020-05-31/distributionsByKeyGroupId/{KeyGroupId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20200531DistributionsByKeyGroupIdKeyGroupIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200531DistributionsByKeyGroupIdKeyGroupIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        .distributionsByKeyGroupId(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531DistributionsByKeyGroupIdKeyGroupId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531DistributionsByKeyGroupIdKeyGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200531DistributionsByKeyGroupIdKeyGroupIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          .distributionsByKeyGroupId(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-05-31',
    '/2020-05-31/distributionsByOriginRequestPolicyId/{OriginRequestPolicyId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        .distributionsByOriginRequestPolicyId(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']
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
                  (typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof get20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyIdQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          .distributionsByOriginRequestPolicyId(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531DistributionsByRealtimeLogConfigIndexMutationKey() {
  return ['2020-05-31', '/2020-05-31/distributionsByRealtimeLogConfig/', 'POST'] as const
}

export function getPost20200531DistributionsByRealtimeLogConfigIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']>[0]
      options?: Parameters<
        (typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531DistributionsByRealtimeLogConfigIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31'].distributionsByRealtimeLogConfig.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531DistributionsByRealtimeLogConfigIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']>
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
              ReturnType<(typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']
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
  const mutationDefaults = getPost20200531DistributionsByRealtimeLogConfigIndexMutationOptions<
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

export function get20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-05-31',
    '/2020-05-31/distributionsByResponseHeadersPolicyId/{ResponseHeadersPolicyId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyIdQueryKey(
        params,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        .distributionsByResponseHeadersPolicyId(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']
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
                  (typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof get20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyIdQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          .distributionsByResponseHeadersPolicyId(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200531DistributionsByWebACLIdWebACLIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distributionsByWebACLId']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-05-31',
    '/2020-05-31/distributionsByWebACLId/{WebACLId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20200531DistributionsByWebACLIdWebACLIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distributionsByWebACLId']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20200531DistributionsByWebACLIdWebACLIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']
        .distributionsByWebACLId(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20200531DistributionsByWebACLIdWebACLId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distributionsByWebACLId']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531DistributionsByWebACLIdWebACLIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20200531DistributionsByWebACLIdWebACLIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']
          .distributionsByWebACLId(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20200531TaggingResourceQueryKey(
  options: Parameters<(typeof client)['2020-05-31']['tagging#Resource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/tagging#Resource', keyArgs] as const
}

export function get20200531TaggingResourceQueryOptions(
  options: Parameters<(typeof client)['2020-05-31']['tagging#Resource']['get']>[0],
) {
  return {
    queryKey: get20200531TaggingResourceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2020-05-31']['tagging#Resource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20200531TaggingResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2020-05-31']['tagging#Resource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['tagging#Resource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['tagging#Resource']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['tagging#Resource']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20200531TaggingResourceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2020-05-31']['tagging#Resource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20200531TaggingResourceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2020-05-31']['tagging#Resource'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20200531FunctionNamePublishIfMatchMutationKey() {
  return ['2020-05-31', '/2020-05-31/function/{Name}/publish#If-Match', 'POST'] as const
}

export function getPost20200531FunctionNamePublishIfMatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['function']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531FunctionNamePublishIfMatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        .function(toValue(params))
        ['publish#If-Match'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531FunctionNamePublishIfMatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['function']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']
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
  const mutationDefaults = getPost20200531FunctionNamePublishIfMatchMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20200531TaggingOperationTagResourceMutationKey() {
  return ['2020-05-31', '/2020-05-31/tagging#Operation=Tag&Resource', 'POST'] as const
}

export function getPost20200531TaggingOperationTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']>[0]
      options: Parameters<
        (typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531TaggingOperationTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['tagging#Operation=Tag&Resource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531TaggingOperationTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']>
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
              ReturnType<(typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']
            >[0]
            options: Parameters<
              (typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']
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
  const mutationDefaults = getPost20200531TaggingOperationTagResourceMutationOptions<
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

export function getPost20200531FunctionNameTestIfMatchMutationKey() {
  return ['2020-05-31', '/2020-05-31/function/{Name}/test#If-Match', 'POST'] as const
}

export function getPost20200531FunctionNameTestIfMatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['function']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531FunctionNameTestIfMatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        .function(toValue(params))
        ['test#If-Match'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531FunctionNameTestIfMatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['function']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']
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
  const mutationDefaults = getPost20200531FunctionNameTestIfMatchMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20200531TaggingOperationUntagResourceMutationKey() {
  return ['2020-05-31', '/2020-05-31/tagging#Operation=Untag&Resource', 'POST'] as const
}

export function getPost20200531TaggingOperationUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']>[0]
      options: Parameters<
        (typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20200531TaggingOperationUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['tagging#Operation=Untag&Resource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20200531TaggingOperationUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']>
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
              ReturnType<(typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']
            >[0]
            options: Parameters<
              (typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']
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
  const mutationDefaults = getPost20200531TaggingOperationUntagResourceMutationOptions<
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

export function getPut20200531DistributionIdPromoteStagingConfigMutationKey() {
  return ['2020-05-31', '/2020-05-31/distribution/{Id}/promote-staging-config', 'PUT'] as const
}

export function getPut20200531DistributionIdPromoteStagingConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distribution']>['promote-staging-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['promote-staging-config']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['distribution']>['promote-staging-config']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2020-05-31']['distribution']>['promote-staging-config']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200531DistributionIdPromoteStagingConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']
        .distribution(toValue(params))
        ['promote-staging-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200531DistributionIdPromoteStagingConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distribution']>['promote-staging-config']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2020-05-31']['distribution']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2020-05-31']['distribution']
                >['promote-staging-config']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['distribution']
              >['promote-staging-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['distribution']
              >['promote-staging-config']['put']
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
  const mutationDefaults = getPut20200531DistributionIdPromoteStagingConfigMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPut20200531RealtimeLogConfigIndexMutationKey() {
  return ['2020-05-31', '/2020-05-31/realtime-log-config/', 'PUT'] as const
}

export function getPut20200531RealtimeLogConfigIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['put']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20200531RealtimeLogConfigIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2020-05-31']['realtime-log-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20200531RealtimeLogConfigIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['put']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['put']>[1]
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
  const mutationDefaults = getPut20200531RealtimeLogConfigIndexMutationOptions<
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
