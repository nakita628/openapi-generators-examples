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

export function getAccessPreviewKey() {
  return ['access-preview'] as const
}

export function getAccessPreviewAnalyzerArnKey() {
  return ['access-preview#analyzerArn'] as const
}

export function getAnalyzedResourceKey() {
  return ['analyzed-resource'] as const
}

export function getAnalyzedResourceAnalyzerArnResourceArnKey() {
  return ['analyzed-resource#analyzerArn&resourceArn'] as const
}

export function getAnalyzerKey() {
  return ['analyzer'] as const
}

export function getArchiveRuleKey() {
  return ['archive-rule'] as const
}

export function getFindingKey() {
  return ['finding'] as const
}

export function getPolicyKey() {
  return ['policy'] as const
}

export function getResourceKey() {
  return ['resource'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPutArchiveRuleMutationKey() {
  return ['archive-rule', '/archive-rule', 'PUT'] as const
}

export function getPutArchiveRuleMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['archive-rule']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['archive-rule']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['archive-rule']['put']>[0]
      options?: Parameters<(typeof client)['archive-rule']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutArchiveRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['archive-rule'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutArchiveRule<
  TError = Exclude<Awaited<ReturnType<(typeof client)['archive-rule']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['archive-rule']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['archive-rule']['put']>[0]
            options?: Parameters<(typeof client)['archive-rule']['put']>[1]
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
  const mutationDefaults = getPutArchiveRuleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPolicyGenerationJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.policy.generation>[0]>,
  options?: Parameters<ReturnType<typeof client.policy.generation>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['policy', '/policy/generation/{jobId}', toValue(params), keyArgs] as const
}

export function getPolicyGenerationJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.policy.generation>[0]>,
  options?: Parameters<ReturnType<typeof client.policy.generation>['get']>[0],
) {
  return {
    queryKey: computed(() => getPolicyGenerationJobIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.policy
        .generation(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePolicyGenerationJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policy.generation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policy.generation>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.policy.generation>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.policy.generation>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.policy.generation>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPolicyGenerationJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.policy.generation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPolicyGenerationJobIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.policy
          .generation(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPolicyGenerationJobIdMutationKey() {
  return ['policy', '/policy/generation/{jobId}', 'PUT'] as const
}

export function getPutPolicyGenerationJobIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policy.generation>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.policy.generation>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policy.generation>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.policy.generation>['put']>[0]
      options?: Parameters<ReturnType<typeof client.policy.generation>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPolicyGenerationJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policy.generation(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPolicyGenerationJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policy.generation>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.policy.generation>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.policy.generation>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.policy.generation>['put']>[0]
            options?: Parameters<ReturnType<typeof client.policy.generation>['put']>[1]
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
  const mutationDefaults = getPutPolicyGenerationJobIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutAccessPreviewMutationKey() {
  return ['access-preview', '/access-preview', 'PUT'] as const
}

export function getPutAccessPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['access-preview']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['access-preview']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['access-preview']['put']>[0]
      options?: Parameters<(typeof client)['access-preview']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccessPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['access-preview'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccessPreview<
  TError = Exclude<Awaited<ReturnType<(typeof client)['access-preview']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['access-preview']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['access-preview']['put']>[0]
            options?: Parameters<(typeof client)['access-preview']['put']>[1]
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
  const mutationDefaults = getPutAccessPreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnalyzerQueryKey(options?: Parameters<typeof client.analyzer.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analyzer', '/analyzer', keyArgs] as const
}

export function getAnalyzerQueryOptions(options?: Parameters<typeof client.analyzer.get>[0]) {
  return {
    queryKey: getAnalyzerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analyzer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyzer<
  TData = Extract<Awaited<ReturnType<typeof client.analyzer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analyzer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.analyzer.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.analyzer.get>>, { error: null }>['data'],
          ReturnType<typeof getAnalyzerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analyzer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyzerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analyzer.get({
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

export function getPutAnalyzerMutationKey() {
  return ['analyzer', '/analyzer', 'PUT'] as const
}

export function getPutAnalyzerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.analyzer.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.analyzer.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.analyzer.put>[0]
      options?: Parameters<typeof client.analyzer.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnalyzerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analyzer.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAnalyzer<
  TError = Exclude<Awaited<ReturnType<typeof client.analyzer.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.analyzer.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.analyzer.put>[0]
            options?: Parameters<typeof client.analyzer.put>[1]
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
  const mutationDefaults = getPutAnalyzerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnalyzerAnalyzerNameArchiveRuleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>,
  options?: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analyzer', '/analyzer/{analyzerName}/archive-rule', toValue(params), keyArgs] as const
}

export function getAnalyzerAnalyzerNameArchiveRuleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>,
  options?: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalyzerAnalyzerNameArchiveRuleQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyzer(toValue(params))
        ['archive-rule'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyzerAnalyzerNameArchiveRule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyzerAnalyzerNameArchiveRuleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnalyzerAnalyzerNameArchiveRuleQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyzer(toValue(params))
          ['archive-rule'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAnalyzerAnalyzerNameArchiveRuleMutationKey() {
  return ['analyzer', '/analyzer/{analyzerName}/archive-rule', 'PUT'] as const
}

export function getPutAnalyzerAnalyzerNameArchiveRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['put']>[0]
      options?: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnalyzerAnalyzerNameArchiveRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .analyzer(toValue(params))
        ['archive-rule'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAnalyzerAnalyzerNameArchiveRule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['put']>[0]
            options?: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['put']>[1]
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
  const mutationDefaults = getPutAnalyzerAnalyzerNameArchiveRuleMutationOptions<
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

export function getAnalyzerAnalyzerNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>,
) {
  return ['analyzer', '/analyzer/{analyzerName}', toValue(params)] as const
}

export function getAnalyzerAnalyzerNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>,
  options?: Parameters<ReturnType<typeof client.analyzer>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalyzerAnalyzerNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyzer(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyzerAnalyzerName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analyzer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.analyzer>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analyzer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analyzer>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyzerAnalyzerNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analyzer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnalyzerAnalyzerNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyzer(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAnalyzerAnalyzerNameMutationKey() {
  return ['analyzer', '/analyzer/{analyzerName}', 'DELETE'] as const
}

export function getDeleteAnalyzerAnalyzerNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analyzer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analyzer>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.analyzer>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.analyzer>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnalyzerAnalyzerNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analyzer(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnalyzerAnalyzerName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analyzer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analyzer>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.analyzer>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.analyzer>['delete']>[1]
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
  const mutationDefaults = getDeleteAnalyzerAnalyzerNameMutationOptions<TError, TOnMutateResult>(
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

export function getAnalyzerAnalyzerNameArchiveRuleRuleNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyzer>['archive-rule']>[0]>,
) {
  return [
    'analyzer',
    '/analyzer/{analyzerName}/archive-rule/{ruleName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAnalyzerAnalyzerNameArchiveRuleRuleNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyzer>['archive-rule']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalyzerAnalyzerNameArchiveRuleRuleNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .analyzer(toValue(params))
        ['archive-rule'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyzerAnalyzerNameArchiveRuleRuleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyzer>['archive-rule']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyzerAnalyzerNameArchiveRuleRuleNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnalyzerAnalyzerNameArchiveRuleRuleNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .analyzer(toValue(params))
          ['archive-rule'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAnalyzerAnalyzerNameArchiveRuleRuleNameMutationKey() {
  return ['analyzer', '/analyzer/{analyzerName}/archive-rule/{ruleName}', 'PUT'] as const
}

export function getPutAnalyzerAnalyzerNameArchiveRuleRuleNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyzer>['archive-rule']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnalyzerAnalyzerNameArchiveRuleRuleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .analyzer(toValue(params))
        ['archive-rule'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAnalyzerAnalyzerNameArchiveRuleRuleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyzer>['archive-rule']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']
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
  const mutationDefaults = getPutAnalyzerAnalyzerNameArchiveRuleRuleNameMutationOptions<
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

export function getDeleteAnalyzerAnalyzerNameArchiveRuleRuleNameMutationKey() {
  return ['analyzer', '/analyzer/{analyzerName}/archive-rule/{ruleName}', 'DELETE'] as const
}

export function getDeleteAnalyzerAnalyzerNameArchiveRuleRuleNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyzer>['archive-rule']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnalyzerAnalyzerNameArchiveRuleRuleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .analyzer(toValue(params))
        ['archive-rule'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnalyzerAnalyzerNameArchiveRuleRuleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analyzer>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.analyzer>['archive-rule']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']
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
  const mutationDefaults = getDeleteAnalyzerAnalyzerNameArchiveRuleRuleNameMutationOptions<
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

export function getAnalyzedResourceAnalyzerArnResourceArnQueryKey(
  options: Parameters<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyzed-resource#analyzerArn&resourceArn',
    '/analyzed-resource#analyzerArn&resourceArn',
    keyArgs,
  ] as const
}

export function getAnalyzedResourceAnalyzerArnResourceArnQueryOptions(
  options: Parameters<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>[0],
) {
  return {
    queryKey: getAnalyzedResourceAnalyzerArnResourceArnQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['analyzed-resource#analyzerArn&resourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyzedResourceAnalyzerArnResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>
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
              ReturnType<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyzedResourceAnalyzerArnResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyzedResourceAnalyzerArnResourceArnQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['analyzed-resource#analyzerArn&resourceArn'].get({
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

export function getPostAccessPreviewAccessPreviewIdMutationKey() {
  return ['access-preview', '/access-preview/{accessPreviewId}', 'POST'] as const
}

export function getPostAccessPreviewAccessPreviewIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-preview']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['access-preview']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['access-preview']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['access-preview']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['access-preview']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccessPreviewAccessPreviewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['access-preview'](toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccessPreviewAccessPreviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-preview']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['access-preview']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['access-preview']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['access-preview']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['access-preview']>['post']>[1]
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
  const mutationDefaults = getPostAccessPreviewAccessPreviewIdMutationOptions<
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

export function getAccessPreviewAnalyzerArnQueryKey(
  options: Parameters<(typeof client)['access-preview#analyzerArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['access-preview#analyzerArn', '/access-preview#analyzerArn', keyArgs] as const
}

export function getAccessPreviewAnalyzerArnQueryOptions(
  options: Parameters<(typeof client)['access-preview#analyzerArn']['get']>[0],
) {
  return {
    queryKey: getAccessPreviewAnalyzerArnQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['access-preview#analyzerArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccessPreviewAnalyzerArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['access-preview#analyzerArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['access-preview#analyzerArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['access-preview#analyzerArn']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['access-preview#analyzerArn']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccessPreviewAnalyzerArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['access-preview#analyzerArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccessPreviewAnalyzerArnQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['access-preview#analyzerArn'].get({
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

export function getPostAnalyzedResourceMutationKey() {
  return ['analyzed-resource', '/analyzed-resource', 'POST'] as const
}

export function getPostAnalyzedResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['analyzed-resource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['analyzed-resource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['analyzed-resource']['post']>[0]
      options?: Parameters<(typeof client)['analyzed-resource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyzedResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['analyzed-resource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalyzedResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['analyzed-resource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['analyzed-resource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['analyzed-resource']['post']>[0]
            options?: Parameters<(typeof client)['analyzed-resource']['post']>[1]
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
  const mutationDefaults = getPostAnalyzedResourceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutFindingMutationKey() {
  return ['finding', '/finding', 'PUT'] as const
}

export function getPutFindingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.finding.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.finding.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.finding.put>[0]
      options?: Parameters<typeof client.finding.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFindingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.finding.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFinding<
  TError = Exclude<Awaited<ReturnType<typeof client.finding.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.finding.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.finding.put>[0]
            options?: Parameters<typeof client.finding.put>[1]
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
  const mutationDefaults = getPutFindingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFindingMutationKey() {
  return ['finding', '/finding', 'POST'] as const
}

export function getPostFindingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.finding.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.finding.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.finding.post>[0]
      options?: Parameters<typeof client.finding.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFindingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.finding.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFinding<
  TError = Exclude<Awaited<ReturnType<typeof client.finding.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.finding.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.finding.post>[0]
            options?: Parameters<typeof client.finding.post>[1]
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
  const mutationDefaults = getPostFindingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPolicyGenerationQueryKey(
  options?: Parameters<typeof client.policy.generation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['policy', '/policy/generation', keyArgs] as const
}

export function getPolicyGenerationQueryOptions(
  options?: Parameters<typeof client.policy.generation.get>[0],
) {
  return {
    queryKey: getPolicyGenerationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.policy.generation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePolicyGeneration<
  TData = Extract<
    Awaited<ReturnType<typeof client.policy.generation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.policy.generation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.policy.generation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.policy.generation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPolicyGenerationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.policy.generation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPolicyGenerationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.policy.generation.get({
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

export function getPutPolicyGenerationMutationKey() {
  return ['policy', '/policy/generation', 'PUT'] as const
}

export function getPutPolicyGenerationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.policy.generation.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.policy.generation.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.policy.generation.put>[0]
      options?: Parameters<typeof client.policy.generation.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPolicyGenerationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policy.generation.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPolicyGeneration<
  TError = Exclude<Awaited<ReturnType<typeof client.policy.generation.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.policy.generation.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.policy.generation.put>[0]
            options?: Parameters<typeof client.policy.generation.put>[1]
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
  const mutationDefaults = getPutPolicyGenerationMutationOptions<TError, TOnMutateResult>()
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

export function getPostResourceScanMutationKey() {
  return ['resource', '/resource/scan', 'POST'] as const
}

export function getPostResourceScanMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resource.scan.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.resource.scan.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.resource.scan.post>[0]
      options?: Parameters<typeof client.resource.scan.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourceScanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resource.scan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResourceScan<
  TError = Exclude<Awaited<ReturnType<typeof client.resource.scan.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.resource.scan.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.resource.scan.post>[0]
            options?: Parameters<typeof client.resource.scan.post>[1]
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
  const mutationDefaults = getPostResourceScanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPolicyValidationMutationKey() {
  return ['policy', '/policy/validation', 'POST'] as const
}

export function getPostPolicyValidationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.policy.validation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.policy.validation.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.policy.validation.post>[0]
      options?: Parameters<typeof client.policy.validation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPolicyValidationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policy.validation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPolicyValidation<
  TError = Exclude<Awaited<ReturnType<typeof client.policy.validation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.policy.validation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.policy.validation.post>[0]
            options?: Parameters<typeof client.policy.validation.post>[1]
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
  const mutationDefaults = getPostPolicyValidationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
