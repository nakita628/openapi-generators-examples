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

export function getV2betaKey() {
  return ['v2beta'] as const
}

export function getV2betaCaseClassificationsSearchQueryKey(
  options?: Parameters<(typeof client.v2beta)['caseClassifications:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/caseClassifications:search', keyArgs] as const
}

export function getV2betaCaseClassificationsSearchQueryOptions(
  options?: Parameters<(typeof client.v2beta)['caseClassifications:search']['get']>[0],
) {
  return {
    queryKey: getV2betaCaseClassificationsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta['caseClassifications:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2betaCaseClassificationsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2beta)['caseClassifications:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2beta)['caseClassifications:search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2beta)['caseClassifications:search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2beta)['caseClassifications:search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2betaCaseClassificationsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2beta)['caseClassifications:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2betaCaseClassificationsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta['caseClassifications:search'].get({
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

export function getV2betaCasesSearchQueryKey(
  options?: Parameters<(typeof client.v2beta)['cases:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/cases:search', keyArgs] as const
}

export function getV2betaCasesSearchQueryOptions(
  options?: Parameters<(typeof client.v2beta)['cases:search']['get']>[0],
) {
  return {
    queryKey: getV2betaCasesSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta['cases:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2betaCasesSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2beta)['cases:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2beta)['cases:search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2beta)['cases:search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2beta)['cases:search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2betaCasesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2beta)['cases:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2betaCasesSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta['cases:search'].get({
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

export function getV2betaNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
) {
  return ['v2beta', '/v2beta/{name}', toValue(params)] as const
}

export function getV2betaNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2betaNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2betaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2betaNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2betaNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV2betaNameMutationKey() {
  return ['v2beta', '/v2beta/{name}', 'PATCH'] as const
}

export function getPatchV2betaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2betaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2betaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta>['patch']>[1]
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
  const mutationDefaults = getPatchV2betaNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2betaParentAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/{parent}/attachments', toValue(params), keyArgs] as const
}

export function getV2betaParentAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta>['attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2betaParentAttachmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta(toValue(params))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2betaParentAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2betaParentAttachmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2betaParentAttachmentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta(toValue(params))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2betaParentAttachmentsMutationKey() {
  return ['v2beta', '/v2beta/{parent}/attachments', 'POST'] as const
}

export function getPostV2betaParentAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta>['attachments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta>['attachments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2betaParentAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta(toValue(params)).attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2betaParentAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['attachments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta>['attachments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta>['attachments']['post']>[1]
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
  const mutationDefaults = getPostV2betaParentAttachmentsMutationOptions<TError, TOnMutateResult>(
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

export function getV2betaParentCasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/{parent}/cases', toValue(params), keyArgs] as const
}

export function getV2betaParentCasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta>['cases']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2betaParentCasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta(toValue(params))
        .cases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2betaParentCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2betaParentCasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['cases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2betaParentCasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta(toValue(params))
          .cases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2betaParentCasesMutationKey() {
  return ['v2beta', '/v2beta/{parent}/cases', 'POST'] as const
}

export function getPostV2betaParentCasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta>['cases']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta>['cases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2betaParentCasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta(toValue(params)).cases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2betaParentCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['cases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta>['cases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta>['cases']['post']>[1]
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
  const mutationDefaults = getPostV2betaParentCasesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2betaParentCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/{parent}/comments', toValue(params), keyArgs] as const
}

export function getV2betaParentCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2betaParentCommentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta(toValue(params))
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2betaParentComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2betaParentCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2betaParentCommentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2betaParentCommentsMutationKey() {
  return ['v2beta', '/v2beta/{parent}/comments', 'POST'] as const
}

export function getPostV2betaParentCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2betaParentCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta(toValue(params)).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2betaParentComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['comments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta>['comments']['post']>[1]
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
  const mutationDefaults = getPostV2betaParentCommentsMutationOptions<TError, TOnMutateResult>(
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
