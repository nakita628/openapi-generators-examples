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

export function getAccountKey() {
  return ['account'] as const
}

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getSignupKey() {
  return ['signup'] as const
}

export function getStatisticsKey() {
  return ['statistics'] as const
}

export function getPostAccount1PushuriMutationKey() {
  return ['account', '/account/1/pushuri', 'POST'] as const
}

export function getPostAccount1PushuriMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['1']['pushuri']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.account)['1']['pushuri']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.account)['1']['pushuri']['post']>[0]
      options?: Parameters<(typeof client.account)['1']['pushuri']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccount1PushuriMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account['1'].pushuri.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccount1Pushuri<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['1']['pushuri']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.account)['1']['pushuri']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.account)['1']['pushuri']['post']>[0]
            options?: Parameters<(typeof client.account)['1']['pushuri']['post']>[1]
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
  const mutationDefaults = getPostAccount1PushuriMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccount2VerifyMutationKey() {
  return ['account', '/account/2/verify', 'POST'] as const
}

export function getPostAccount2VerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['2']['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.account)['2']['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.account)['2']['verify']['post']>[0]
      options?: Parameters<(typeof client.account)['2']['verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccount2VerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account['2'].verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccount2Verify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['2']['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.account)['2']['verify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.account)['2']['verify']['post']>[0]
            options?: Parameters<(typeof client.account)['2']['verify']['post']>[1]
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
  const mutationDefaults = getPostAccount2VerifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauth21AuthorizeQueryKey(
  options: Parameters<(typeof client.oauth2)['1']['authorize']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth2', '/oauth2/1/authorize', keyArgs] as const
}

export function getOauth21AuthorizeQueryOptions(
  options: Parameters<(typeof client.oauth2)['1']['authorize']['get']>[0],
) {
  return {
    queryKey: getOauth21AuthorizeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth2['1'].authorize.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOauth21Authorize<
  TData = Extract<
    Awaited<ReturnType<(typeof client.oauth2)['1']['authorize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['authorize']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['authorize']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['authorize']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauth21AuthorizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.oauth2)['1']['authorize']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOauth21AuthorizeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth2['1'].authorize.get({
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

export function getPostOauth21CodeMutationKey() {
  return ['oauth2', '/oauth2/1/code', 'POST'] as const
}

export function getPostOauth21CodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.oauth2)['1']['code']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['code']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.oauth2)['1']['code']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth21CodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2['1'].code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth21Code<
  TError = Exclude<Awaited<ReturnType<(typeof client.oauth2)['1']['code']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['code']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.oauth2)['1']['code']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['code']['post']>[1]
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
  const mutationDefaults = getPostOauth21CodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauth21FileUploadMutationKey() {
  return ['oauth2', '/oauth2/1/file/upload', 'POST'] as const
}

export function getPostOauth21FileUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['file']['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['file']['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.oauth2)['1']['file']['upload']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['file']['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth21FileUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2['1'].file.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth21FileUpload<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['file']['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['file']['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.oauth2)['1']['file']['upload']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['file']['upload']['post']>[1]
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
  const mutationDefaults = getPostOauth21FileUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauth21FileUriQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.oauth2)['1']['file']>[0]>,
) {
  return ['oauth2', '/oauth2/1/file/{uri}', toValue(params)] as const
}

export function getOauth21FileUriQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.oauth2)['1']['file']>[0]>,
  options?: Parameters<ReturnType<(typeof client.oauth2)['1']['file']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOauth21FileUriQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth2['1']
        .file(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOauth21FileUri<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['file']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['file']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.oauth2)['1']['file']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['file']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['file']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauth21FileUriQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.oauth2)['1']['file']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOauth21FileUriQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth2['1']
          .file(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOauth21FilesIndexQueryKey() {
  return ['oauth2', '/oauth2/1/files/'] as const
}

export function getOauth21FilesIndexQueryOptions(
  options?: Parameters<(typeof client.oauth2)['1']['files']['get']>[0],
) {
  return {
    queryKey: getOauth21FilesIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth2['1'].files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOauth21FilesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.oauth2)['1']['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.oauth2)['1']['files']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauth21FilesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.oauth2)['1']['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOauth21FilesIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth2['1'].files.get({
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

export function getOauth21FilesIssuedQueryKey() {
  return ['oauth2', '/oauth2/1/files/issued'] as const
}

export function getOauth21FilesIssuedQueryOptions(
  options?: Parameters<(typeof client.oauth2)['1']['files']['issued']['get']>[0],
) {
  return {
    queryKey: getOauth21FilesIssuedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth2['1'].files.issued.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOauth21FilesIssued<
  TData = Extract<
    Awaited<ReturnType<(typeof client.oauth2)['1']['files']['issued']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['files']['issued']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['files']['issued']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['files']['issued']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauth21FilesIssuedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.oauth2)['1']['files']['issued']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOauth21FilesIssuedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth2['1'].files.issued.get({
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

export function getOauth21FilesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.oauth2)['1']['files']>[0]>,
) {
  return ['oauth2', '/oauth2/1/files/{id}', toValue(params)] as const
}

export function getOauth21FilesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.oauth2)['1']['files']>[0]>,
  options?: Parameters<ReturnType<(typeof client.oauth2)['1']['files']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOauth21FilesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth2['1']
        .files(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOauth21FilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['files']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.oauth2)['1']['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['files']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['files']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauth21FilesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.oauth2)['1']['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOauth21FilesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth2['1']
          .files(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOauth21PullDoctypeMutationKey() {
  return ['oauth2', '/oauth2/1/pull/doctype', 'POST'] as const
}

export function getPostOauth21PullDoctypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['doctype']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['doctype']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.oauth2)['1']['pull']['doctype']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['pull']['doctype']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth21PullDoctypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2['1'].pull.doctype.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth21PullDoctype<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['doctype']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['doctype']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.oauth2)['1']['pull']['doctype']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['pull']['doctype']['post']>[1]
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
  const mutationDefaults = getPostOauth21PullDoctypeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauth21PullIssuersMutationKey() {
  return ['oauth2', '/oauth2/1/pull/issuers', 'POST'] as const
}

export function getPostOauth21PullIssuersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['issuers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['issuers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.oauth2)['1']['pull']['issuers']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['pull']['issuers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth21PullIssuersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2['1'].pull.issuers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth21PullIssuers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['issuers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['issuers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.oauth2)['1']['pull']['issuers']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['pull']['issuers']['post']>[1]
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
  const mutationDefaults = getPostOauth21PullIssuersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauth21PullParametersMutationKey() {
  return ['oauth2', '/oauth2/1/pull/parameters', 'POST'] as const
}

export function getPostOauth21PullParametersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['parameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['parameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.oauth2)['1']['pull']['parameters']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['pull']['parameters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth21PullParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2['1'].pull.parameters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth21PullParameters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['parameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['parameters']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.oauth2)['1']['pull']['parameters']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['pull']['parameters']['post']>[1]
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
  const mutationDefaults = getPostOauth21PullParametersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauth21PullPulldocumentMutationKey() {
  return ['oauth2', '/oauth2/1/pull/pulldocument', 'POST'] as const
}

export function getPostOauth21PullPulldocumentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth21PullPulldocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2['1'].pull.pulldocument.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth21PullPulldocument<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>[1]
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
  const mutationDefaults = getPostOauth21PullPulldocumentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauth21RevokeMutationKey() {
  return ['oauth2', '/oauth2/1/revoke', 'POST'] as const
}

export function getPostOauth21RevokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.oauth2)['1']['revoke']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['revoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth21RevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2['1'].revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth21Revoke<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['revoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['revoke']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.oauth2)['1']['revoke']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['revoke']['post']>[1]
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
  const mutationDefaults = getPostOauth21RevokeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauth21TokenMutationKey() {
  return ['oauth2', '/oauth2/1/token', 'POST'] as const
}

export function getPostOauth21TokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.oauth2)['1']['token']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth21TokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2['1'].token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth21Token<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['token']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.oauth2)['1']['token']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['token']['post']>[1]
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
  const mutationDefaults = getPostOauth21TokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOauth21UserQueryKey() {
  return ['oauth2', '/oauth2/1/user'] as const
}

export function getOauth21UserQueryOptions(
  options?: Parameters<(typeof client.oauth2)['1']['user']['get']>[0],
) {
  return {
    queryKey: getOauth21UserQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth2['1'].user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOauth21User<
  TData = Extract<
    Awaited<ReturnType<(typeof client.oauth2)['1']['user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.oauth2)['1']['user']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['user']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['1']['user']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauth21UserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.oauth2)['1']['user']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOauth21UserQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth2['1'].user.get({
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

export function getOauth21XmlUriQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.oauth2)['1']['xml']>[0]>,
) {
  return ['oauth2', '/oauth2/1/xml/{uri}', toValue(params)] as const
}

export function getOauth21XmlUriQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.oauth2)['1']['xml']>[0]>,
  options?: Parameters<ReturnType<(typeof client.oauth2)['1']['xml']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOauth21XmlUriQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth2['1']
        .xml(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOauth21XmlUri<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['xml']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['xml']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.oauth2)['1']['xml']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['xml']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['xml']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauth21XmlUriQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.oauth2)['1']['xml']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOauth21XmlUriQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth2['1']
          .xml(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOauth22FilesIssuedQueryKey() {
  return ['oauth2', '/oauth2/2/files/issued'] as const
}

export function getOauth22FilesIssuedQueryOptions(
  options?: Parameters<(typeof client.oauth2)['2']['files']['issued']['get']>[0],
) {
  return {
    queryKey: getOauth22FilesIssuedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth2['2'].files.issued.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOauth22FilesIssued<
  TData = Extract<
    Awaited<ReturnType<(typeof client.oauth2)['2']['files']['issued']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['2']['files']['issued']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['2']['files']['issued']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['2']['files']['issued']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauth22FilesIssuedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.oauth2)['2']['files']['issued']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOauth22FilesIssuedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth2['2'].files.issued.get({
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

export function getOauth22XmlEaadhaarQueryKey() {
  return ['oauth2', '/oauth2/2/xml/eaadhaar'] as const
}

export function getOauth22XmlEaadhaarQueryOptions(
  options?: Parameters<(typeof client.oauth2)['2']['xml']['eaadhaar']['get']>[0],
) {
  return {
    queryKey: getOauth22XmlEaadhaarQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth2['2'].xml.eaadhaar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOauth22XmlEaadhaar<
  TData = Extract<
    Awaited<ReturnType<(typeof client.oauth2)['2']['xml']['eaadhaar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['2']['xml']['eaadhaar']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['2']['xml']['eaadhaar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.oauth2)['2']['xml']['eaadhaar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOauth22XmlEaadhaarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.oauth2)['2']['xml']['eaadhaar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOauth22XmlEaadhaarQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth2['2'].xml.eaadhaar.get({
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

export function getPostSignup1DemoauthverifyMutationKey() {
  return ['signup', '/signup/1/demoauthverify', 'POST'] as const
}

export function getPostSignup1DemoauthverifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.signup)['1']['demoauthverify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.signup)['1']['demoauthverify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.signup)['1']['demoauthverify']['post']>[0]
      options?: Parameters<(typeof client.signup)['1']['demoauthverify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignup1DemoauthverifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signup['1'].demoauthverify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignup1Demoauthverify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.signup)['1']['demoauthverify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.signup)['1']['demoauthverify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.signup)['1']['demoauthverify']['post']>[0]
            options?: Parameters<(typeof client.signup)['1']['demoauthverify']['post']>[1]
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
  const mutationDefaults = getPostSignup1DemoauthverifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSignup2DemoauthMutationKey() {
  return ['signup', '/signup/2/demoauth', 'POST'] as const
}

export function getPostSignup2DemoauthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.signup)['2']['demoauth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.signup)['2']['demoauth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.signup)['2']['demoauth']['post']>[0]
      options?: Parameters<(typeof client.signup)['2']['demoauth']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignup2DemoauthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signup['2'].demoauth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignup2Demoauth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.signup)['2']['demoauth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.signup)['2']['demoauth']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.signup)['2']['demoauth']['post']>[0]
            options?: Parameters<(typeof client.signup)['2']['demoauth']['post']>[1]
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
  const mutationDefaults = getPostSignup2DemoauthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStatistics1CountsMutationKey() {
  return ['statistics', '/statistics/1/counts', 'POST'] as const
}

export function getPostStatistics1CountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.statistics)['1']['counts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.statistics)['1']['counts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.statistics)['1']['counts']['post']>[0]
      options?: Parameters<(typeof client.statistics)['1']['counts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStatistics1CountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.statistics['1'].counts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStatistics1Counts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.statistics)['1']['counts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.statistics)['1']['counts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.statistics)['1']['counts']['post']>[0]
            options?: Parameters<(typeof client.statistics)['1']['counts']['post']>[1]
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
  const mutationDefaults = getPostStatistics1CountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
