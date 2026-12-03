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

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiPolicyEngineEvaluateMutationKey() {
  return ['api', '/api/policy-engine/evaluate', 'POST'] as const
}

export function getPostApiPolicyEngineEvaluateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['policy-engine']['evaluate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['policy-engine']['evaluate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['policy-engine']['evaluate']['post']>[0]
      options: Parameters<(typeof client.api)['policy-engine']['evaluate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPolicyEngineEvaluateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['policy-engine'].evaluate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPolicyEngineEvaluate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['policy-engine']['evaluate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['policy-engine']['evaluate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api)['policy-engine']['evaluate']['post']>[0]
            options: Parameters<(typeof client.api)['policy-engine']['evaluate']['post']>[1]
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
  const mutationDefaults = getPostApiPolicyEngineEvaluateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPolicyEnginePoliciesQueryKey() {
  return ['api', '/api/policy-engine/policies'] as const
}

export function getApiPolicyEnginePoliciesQueryOptions(
  options: Parameters<(typeof client.api)['policy-engine']['policies']['get']>[0],
) {
  return {
    queryKey: getApiPolicyEnginePoliciesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['policy-engine'].policies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPolicyEnginePolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPolicyEnginePoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['policy-engine']['policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPolicyEnginePoliciesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['policy-engine'].policies.get({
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

export function getApiPolicyEnginePoliciesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['policy-engine']['policies']>[0]>,
) {
  return ['api', '/api/policy-engine/policies/{id}', toValue(params)] as const
}

export function getApiPolicyEnginePoliciesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['policy-engine']['policies']>[0]>,
  options: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPolicyEnginePoliciesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['policy-engine']
        .policies(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPolicyEnginePoliciesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['policy-engine']['policies']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPolicyEnginePoliciesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPolicyEnginePoliciesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['policy-engine']
          .policies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPolicyEnginePoliciesIdMutationKey() {
  return ['api', '/api/policy-engine/policies/{id}', 'PUT'] as const
}

export function getPutApiPolicyEnginePoliciesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['policy-engine']['policies']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>[0]
      options: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPolicyEnginePoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['policy-engine']
        .policies(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPolicyEnginePoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['policy-engine']['policies']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>[0]
            options: Parameters<
              ReturnType<(typeof client.api)['policy-engine']['policies']>['put']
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
  const mutationDefaults = getPutApiPolicyEnginePoliciesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiPolicyEnginePoliciesIdMutationKey() {
  return ['api', '/api/policy-engine/policies/{id}', 'POST'] as const
}

export function getPostApiPolicyEnginePoliciesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['policy-engine']['policies']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>[0]
      options: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPolicyEnginePoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['policy-engine']
        .policies(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPolicyEnginePoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['policy-engine']['policies']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api)['policy-engine']['policies']>['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api)['policy-engine']['policies']>['post']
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
  const mutationDefaults = getPostApiPolicyEnginePoliciesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiPolicyEnginePoliciesIdMutationKey() {
  return ['api', '/api/policy-engine/policies/{id}', 'DELETE'] as const
}

export function getDeleteApiPolicyEnginePoliciesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['policy-engine']['policies']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPolicyEnginePoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['policy-engine']
        .policies(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPolicyEnginePoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['policy-engine']['policies']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']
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
  const mutationDefaults = getDeleteApiPolicyEnginePoliciesIdMutationOptions<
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
