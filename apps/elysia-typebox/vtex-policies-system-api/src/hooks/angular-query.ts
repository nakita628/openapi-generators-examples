import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPostApiPolicyEngineEvaluate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['policy-engine']['evaluate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPolicyEngineEvaluateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPolicyEnginePoliciesQueryKey() {
  return ['api', '/api/policy-engine/policies'] as const
}

export function getApiPolicyEnginePoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['policy-engine']['policies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPolicyEnginePoliciesQueryKey>
  >({
    queryKey: getApiPolicyEnginePoliciesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['policy-engine'].policies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPolicyEnginePolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPolicyEnginePoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['policy-engine']['policies']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiPolicyEnginePoliciesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiPolicyEnginePoliciesIdQueryKey(
  params: Parameters<(typeof client.api)['policy-engine']['policies']>[0],
) {
  return ['api', '/api/policy-engine/policies/{id}', params] as const
}

export function getApiPolicyEnginePoliciesIdQueryOptions<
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
  params: Parameters<(typeof client.api)['policy-engine']['policies']>[0],
  options: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPolicyEnginePoliciesIdQueryKey>
  >({
    queryKey: getApiPolicyEnginePoliciesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['policy-engine']
        .policies(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPolicyEnginePoliciesId<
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
  params: () => Parameters<(typeof client.api)['policy-engine']['policies']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPolicyEnginePoliciesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiPolicyEnginePoliciesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<(typeof client.api)['policy-engine']['policies']>[0]) {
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
      const { data, error } = await client.api['policy-engine'].policies(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiPolicyEnginePoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['policy-engine']['policies']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>>,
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPolicyEnginePoliciesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<(typeof client.api)['policy-engine']['policies']>[0]) {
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
      const { data, error } = await client.api['policy-engine'].policies(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiPolicyEnginePoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['policy-engine']['policies']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>[0]
          options: Parameters<
            ReturnType<(typeof client.api)['policy-engine']['policies']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPolicyEnginePoliciesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<(typeof client.api)['policy-engine']['policies']>[0]) {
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
        .policies(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiPolicyEnginePoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api)['policy-engine']['policies']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiPolicyEnginePoliciesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
