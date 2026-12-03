import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getActionBatchDeleteAttributesKey() {
  return ['#Action=BatchDeleteAttributes'] as const
}

export function getActionBatchPutAttributesKey() {
  return ['#Action=BatchPutAttributes'] as const
}

export function getActionCreateDomainKey() {
  return ['#Action=CreateDomain'] as const
}

export function getActionDeleteAttributesKey() {
  return ['#Action=DeleteAttributes'] as const
}

export function getActionDeleteDomainKey() {
  return ['#Action=DeleteDomain'] as const
}

export function getActionDomainMetadataKey() {
  return ['#Action=DomainMetadata'] as const
}

export function getActionGetAttributesKey() {
  return ['#Action=GetAttributes'] as const
}

export function getActionListDomainsKey() {
  return ['#Action=ListDomains'] as const
}

export function getActionPutAttributesKey() {
  return ['#Action=PutAttributes'] as const
}

export function getActionSelectKey() {
  return ['#Action=Select'] as const
}

export function getActionBatchDeleteAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=BatchDeleteAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=BatchDeleteAttributes', '/#Action=BatchDeleteAttributes', keyArgs] as const
}

export function getActionBatchDeleteAttributesQueryOptions(
  options: Parameters<(typeof client)['#Action=BatchDeleteAttributes']['get']>[0],
) {
  return {
    queryKey: getActionBatchDeleteAttributesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=BatchDeleteAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionBatchDeleteAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BatchDeleteAttributes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BatchDeleteAttributes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionBatchDeleteAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=BatchDeleteAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionBatchDeleteAttributesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=BatchDeleteAttributes'].get({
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

export function getPostActionBatchDeleteAttributesMutationKey() {
  return ['#Action=BatchDeleteAttributes', '/#Action=BatchDeleteAttributes', 'POST'] as const
}

export function getPostActionBatchDeleteAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchDeleteAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=BatchDeleteAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=BatchDeleteAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionBatchDeleteAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=BatchDeleteAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionBatchDeleteAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BatchDeleteAttributes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=BatchDeleteAttributes']['post']>[0]
            options: Parameters<(typeof client)['#Action=BatchDeleteAttributes']['post']>[1]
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
  const mutationDefaults = getPostActionBatchDeleteAttributesMutationOptions<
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

export function getActionBatchPutAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=BatchPutAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=BatchPutAttributes', '/#Action=BatchPutAttributes', keyArgs] as const
}

export function getActionBatchPutAttributesQueryOptions(
  options: Parameters<(typeof client)['#Action=BatchPutAttributes']['get']>[0],
) {
  return {
    queryKey: getActionBatchPutAttributesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=BatchPutAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionBatchPutAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchPutAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchPutAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BatchPutAttributes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BatchPutAttributes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionBatchPutAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=BatchPutAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionBatchPutAttributesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=BatchPutAttributes'].get({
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

export function getPostActionBatchPutAttributesMutationKey() {
  return ['#Action=BatchPutAttributes', '/#Action=BatchPutAttributes', 'POST'] as const
}

export function getPostActionBatchPutAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchPutAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchPutAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=BatchPutAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=BatchPutAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionBatchPutAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=BatchPutAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionBatchPutAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchPutAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=BatchPutAttributes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=BatchPutAttributes']['post']>[0]
            options: Parameters<(typeof client)['#Action=BatchPutAttributes']['post']>[1]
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
  const mutationDefaults = getPostActionBatchPutAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateDomainQueryKey(
  options: Parameters<(typeof client)['#Action=CreateDomain']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateDomain', '/#Action=CreateDomain', keyArgs] as const
}

export function getActionCreateDomainQueryOptions(
  options: Parameters<(typeof client)['#Action=CreateDomain']['get']>[0],
) {
  return {
    queryKey: getActionCreateDomainQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=CreateDomain'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionCreateDomain<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionCreateDomainQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateDomain']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionCreateDomainQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=CreateDomain'].get({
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

export function getPostActionCreateDomainMutationKey() {
  return ['#Action=CreateDomain', '/#Action=CreateDomain', 'POST'] as const
}

export function getPostActionCreateDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateDomain']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateDomain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateDomain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=CreateDomain']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateDomain']['post']>[1]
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
  const mutationDefaults = getPostActionCreateDomainMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteAttributes', '/#Action=DeleteAttributes', keyArgs] as const
}

export function getActionDeleteAttributesQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteAttributes']['get']>[0],
) {
  return {
    queryKey: getActionDeleteAttributesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteAttributes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteAttributes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteAttributesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteAttributes'].get({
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

export function getPostActionDeleteAttributesMutationKey() {
  return ['#Action=DeleteAttributes', '/#Action=DeleteAttributes', 'POST'] as const
}

export function getPostActionDeleteAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteAttributes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteAttributes']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteAttributes']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteDomainQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDomain']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteDomain', '/#Action=DeleteDomain', keyArgs] as const
}

export function getActionDeleteDomainQueryOptions(
  options: Parameters<(typeof client)['#Action=DeleteDomain']['get']>[0],
) {
  return {
    queryKey: getActionDeleteDomainQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DeleteDomain'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDeleteDomain<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDeleteDomainQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDomain']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDeleteDomainQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DeleteDomain'].get({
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

export function getPostActionDeleteDomainMutationKey() {
  return ['#Action=DeleteDomain', '/#Action=DeleteDomain', 'POST'] as const
}

export function getPostActionDeleteDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDomain']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDomain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDomain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DeleteDomain']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteDomain']['post']>[1]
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
  const mutationDefaults = getPostActionDeleteDomainMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDomainMetadataQueryKey(
  options: Parameters<(typeof client)['#Action=DomainMetadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DomainMetadata', '/#Action=DomainMetadata', keyArgs] as const
}

export function getActionDomainMetadataQueryOptions(
  options: Parameters<(typeof client)['#Action=DomainMetadata']['get']>[0],
) {
  return {
    queryKey: getActionDomainMetadataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=DomainMetadata'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionDomainMetadata<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DomainMetadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DomainMetadata']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DomainMetadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DomainMetadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionDomainMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DomainMetadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionDomainMetadataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=DomainMetadata'].get({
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

export function getPostActionDomainMetadataMutationKey() {
  return ['#Action=DomainMetadata', '/#Action=DomainMetadata', 'POST'] as const
}

export function getPostActionDomainMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DomainMetadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DomainMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DomainMetadata']['post']>[0]
      options: Parameters<(typeof client)['#Action=DomainMetadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDomainMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DomainMetadata'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDomainMetadata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DomainMetadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DomainMetadata']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=DomainMetadata']['post']>[0]
            options: Parameters<(typeof client)['#Action=DomainMetadata']['post']>[1]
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
  const mutationDefaults = getPostActionDomainMetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=GetAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetAttributes', '/#Action=GetAttributes', keyArgs] as const
}

export function getActionGetAttributesQueryOptions(
  options: Parameters<(typeof client)['#Action=GetAttributes']['get']>[0],
) {
  return {
    queryKey: getActionGetAttributesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=GetAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionGetAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetAttributes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetAttributes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionGetAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionGetAttributesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=GetAttributes'].get({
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

export function getPostActionGetAttributesMutationKey() {
  return ['#Action=GetAttributes', '/#Action=GetAttributes', 'POST'] as const
}

export function getPostActionGetAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetAttributes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=GetAttributes']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetAttributes']['post']>[1]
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
  const mutationDefaults = getPostActionGetAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListDomainsQueryKey(
  options: Parameters<(typeof client)['#Action=ListDomains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListDomains', '/#Action=ListDomains', keyArgs] as const
}

export function getActionListDomainsQueryOptions(
  options: Parameters<(typeof client)['#Action=ListDomains']['get']>[0],
) {
  return {
    queryKey: getActionListDomainsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=ListDomains'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionListDomains<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListDomains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListDomains']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListDomains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListDomains']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionListDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListDomains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionListDomainsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=ListDomains'].get({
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

export function getPostActionListDomainsMutationKey() {
  return ['#Action=ListDomains', '/#Action=ListDomains', 'POST'] as const
}

export function getPostActionListDomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListDomains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListDomains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListDomains']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListDomains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListDomains'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListDomains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListDomains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListDomains']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=ListDomains']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListDomains']['post']>[1]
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
  const mutationDefaults = getPostActionListDomainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionPutAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=PutAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutAttributes', '/#Action=PutAttributes', keyArgs] as const
}

export function getActionPutAttributesQueryOptions(
  options: Parameters<(typeof client)['#Action=PutAttributes']['get']>[0],
) {
  return {
    queryKey: getActionPutAttributesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=PutAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionPutAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutAttributes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutAttributes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPutAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionPutAttributesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=PutAttributes'].get({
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

export function getPostActionPutAttributesMutationKey() {
  return ['#Action=PutAttributes', '/#Action=PutAttributes', 'POST'] as const
}

export function getPostActionPutAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPutAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutAttributes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=PutAttributes']['post']>[0]
            options: Parameters<(typeof client)['#Action=PutAttributes']['post']>[1]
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
  const mutationDefaults = getPostActionPutAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionSelectQueryKey(
  options: Parameters<(typeof client)['#Action=Select']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=Select', '/#Action=Select', keyArgs] as const
}

export function getActionSelectQueryOptions(
  options: Parameters<(typeof client)['#Action=Select']['get']>[0],
) {
  return {
    queryKey: getActionSelectQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Action=Select'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionSelect<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=Select']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=Select']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=Select']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=Select']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionSelectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=Select']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionSelectQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Action=Select'].get({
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

export function getPostActionSelectMutationKey() {
  return ['#Action=Select', '/#Action=Select', 'POST'] as const
}

export function getPostActionSelectMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=Select']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=Select']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=Select']['post']>[0]
      options: Parameters<(typeof client)['#Action=Select']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSelectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=Select'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSelect<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=Select']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=Select']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Action=Select']['post']>[0]
            options: Parameters<(typeof client)['#Action=Select']['post']>[1]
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
  const mutationDefaults = getPostActionSelectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
