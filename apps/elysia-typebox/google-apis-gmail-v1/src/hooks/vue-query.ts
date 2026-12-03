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

export function getGmailKey() {
  return ['gmail'] as const
}

export function getGmailV1UsersUserIdDraftsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gmail', '/gmail/v1/users/{userId}/drafts', toValue(params), keyArgs] as const
}

export function getGmailV1UsersUserIdDraftsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdDraftsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .drafts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdDrafts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdDraftsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdDraftsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .drafts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGmailV1UsersUserIdDraftsMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/drafts', 'POST'] as const
}

export function getPostGmailV1UsersUserIdDraftsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdDraftsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .drafts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdDrafts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['post']>[1]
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
  const mutationDefaults = getPostGmailV1UsersUserIdDraftsMutationOptions<TError, TOnMutateResult>(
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

export function getPostGmailV1UsersUserIdDraftsSendMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/drafts/send', 'POST'] as const
}

export function getPostGmailV1UsersUserIdDraftsSendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']>[0]
      options?: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdDraftsSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .drafts.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdDraftsSend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['drafts']['send']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdDraftsSendMutationOptions<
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

export function getGmailV1UsersUserIdDraftsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'gmail',
    '/gmail/v1/users/{userId}/drafts/{id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getGmailV1UsersUserIdDraftsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdDraftsIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .drafts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdDraftsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdDraftsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGmailV1UsersUserIdDraftsIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .drafts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGmailV1UsersUserIdDraftsIdMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/drafts/{id}', 'PUT'] as const
}

export function getPutGmailV1UsersUserIdDraftsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGmailV1UsersUserIdDraftsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .drafts(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGmailV1UsersUserIdDraftsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['put']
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
  const mutationDefaults = getPutGmailV1UsersUserIdDraftsIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteGmailV1UsersUserIdDraftsIdMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/drafts/{id}', 'DELETE'] as const
}

export function getDeleteGmailV1UsersUserIdDraftsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGmailV1UsersUserIdDraftsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .drafts(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGmailV1UsersUserIdDraftsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['drafts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['drafts']>['delete']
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
  const mutationDefaults = getDeleteGmailV1UsersUserIdDraftsIdMutationOptions<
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

export function getGmailV1UsersUserIdHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gmail', '/gmail/v1/users/{userId}/history', toValue(params), keyArgs] as const
}

export function getGmailV1UsersUserIdHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['history']['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdHistoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['history']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdHistoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .history.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGmailV1UsersUserIdLabelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
) {
  return ['gmail', '/gmail/v1/users/{userId}/labels', toValue(params)] as const
}

export function getGmailV1UsersUserIdLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdLabelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdLabelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .labels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGmailV1UsersUserIdLabelsMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/labels', 'POST'] as const
}

export function getPostGmailV1UsersUserIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.gmail.v1.users>['labels']['post']>[1]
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
  const mutationDefaults = getPostGmailV1UsersUserIdLabelsMutationOptions<TError, TOnMutateResult>(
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

export function getGmailV1UsersUserIdLabelsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['labels']>[0]>,
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/labels/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGmailV1UsersUserIdLabelsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['labels']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdLabelsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .labels(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdLabelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['labels']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdLabelsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdLabelsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .labels(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGmailV1UsersUserIdLabelsIdMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/labels/{id}', 'PUT'] as const
}

export function getPutGmailV1UsersUserIdLabelsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['labels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGmailV1UsersUserIdLabelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .labels(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGmailV1UsersUserIdLabelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['put']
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
  const mutationDefaults = getPutGmailV1UsersUserIdLabelsIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteGmailV1UsersUserIdLabelsIdMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/labels/{id}', 'DELETE'] as const
}

export function getDeleteGmailV1UsersUserIdLabelsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['labels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGmailV1UsersUserIdLabelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .labels(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGmailV1UsersUserIdLabelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['delete']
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
  const mutationDefaults = getDeleteGmailV1UsersUserIdLabelsIdMutationOptions<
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

export function getPatchGmailV1UsersUserIdLabelsIdMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/labels/{id}', 'PATCH'] as const
}

export function getPatchGmailV1UsersUserIdLabelsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['labels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGmailV1UsersUserIdLabelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .labels(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGmailV1UsersUserIdLabelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['labels']>['patch']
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
  const mutationDefaults = getPatchGmailV1UsersUserIdLabelsIdMutationOptions<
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

export function getGmailV1UsersUserIdMessagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gmail', '/gmail/v1/users/{userId}/messages', toValue(params), keyArgs] as const
}

export function getGmailV1UsersUserIdMessagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdMessagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdMessagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .messages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGmailV1UsersUserIdMessagesMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages', 'POST'] as const
}

export function getPostGmailV1UsersUserIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['post']>[1]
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
  const mutationDefaults = getPostGmailV1UsersUserIdMessagesMutationOptions<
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

export function getPostGmailV1UsersUserIdMessagesBatchDeleteMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/batchDelete', 'POST'] as const
}

export function getPostGmailV1UsersUserIdMessagesBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdMessagesBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .messages.batchDelete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdMessagesBatchDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['messages']['batchDelete']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdMessagesBatchDeleteMutationOptions<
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

export function getPostGmailV1UsersUserIdMessagesBatchModifyMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/batchModify', 'POST'] as const
}

export function getPostGmailV1UsersUserIdMessagesBatchModifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdMessagesBatchModifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .messages.batchModify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdMessagesBatchModify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['messages']['batchModify']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdMessagesBatchModifyMutationOptions<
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

export function getPostGmailV1UsersUserIdMessagesImportMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/import', 'POST'] as const
}

export function getPostGmailV1UsersUserIdMessagesImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdMessagesImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .messages.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdMessagesImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['messages']['import']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdMessagesImportMutationOptions<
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

export function getPostGmailV1UsersUserIdMessagesSendMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/send', 'POST'] as const
}

export function getPostGmailV1UsersUserIdMessagesSendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']>[0]
      options?: Parameters<ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdMessagesSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .messages.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdMessagesSend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['messages']['send']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdMessagesSendMutationOptions<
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

export function getGmailV1UsersUserIdMessagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'gmail',
    '/gmail/v1/users/{userId}/messages/{id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getGmailV1UsersUserIdMessagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdMessagesIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .messages(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdMessagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGmailV1UsersUserIdMessagesIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .messages(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteGmailV1UsersUserIdMessagesIdMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/{id}', 'DELETE'] as const
}

export function getDeleteGmailV1UsersUserIdMessagesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGmailV1UsersUserIdMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .messages(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGmailV1UsersUserIdMessagesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['delete']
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
  const mutationDefaults = getDeleteGmailV1UsersUserIdMessagesIdMutationOptions<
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

export function getPostGmailV1UsersUserIdMessagesIdModifyMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/{id}/modify', 'POST'] as const
}

export function getPostGmailV1UsersUserIdMessagesIdModifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdMessagesIdModifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .messages(toValue(params2))
        .modify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdMessagesIdModify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['modify']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdMessagesIdModifyMutationOptions<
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

export function getPostGmailV1UsersUserIdMessagesIdTrashMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/{id}/trash', 'POST'] as const
}

export function getPostGmailV1UsersUserIdMessagesIdTrashMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdMessagesIdTrashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .messages(toValue(params2))
        .trash.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdMessagesIdTrash<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['trash']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdMessagesIdTrashMutationOptions<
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

export function getPostGmailV1UsersUserIdMessagesIdUntrashMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/messages/{id}/untrash', 'POST'] as const
}

export function getPostGmailV1UsersUserIdMessagesIdUntrashMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdMessagesIdUntrashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .messages(toValue(params2))
        .untrash.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdMessagesIdUntrash<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['untrash']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdMessagesIdUntrashMutationOptions<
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

export function getGmailV1UsersUserIdMessagesMessageIdAttachmentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']>[0]
  >,
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/messages/{messageId}/attachments/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getGmailV1UsersUserIdMessagesMessageIdAttachmentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGmailV1UsersUserIdMessagesMessageIdAttachmentsIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .messages(toValue(params2))
        .attachments(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdMessagesMessageIdAttachmentsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['messages']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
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
                  ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdMessagesMessageIdAttachmentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['messages']>['attachments']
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
        getGmailV1UsersUserIdMessagesMessageIdAttachmentsIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .messages(toValue(params2))
          .attachments(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGmailV1UsersUserIdProfileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
) {
  return ['gmail', '/gmail/v1/users/{userId}/profile', toValue(params)] as const
}

export function getGmailV1UsersUserIdProfileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['profile']['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdProfileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .profile.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdProfile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['profile']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['profile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['profile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['profile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdProfileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .profile.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGmailV1UsersUserIdSettingsAutoForwardingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/autoForwarding', toValue(params)] as const
}

export function getGmailV1UsersUserIdSettingsAutoForwardingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<
    ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdSettingsAutoForwardingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.autoForwarding.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsAutoForwarding<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsAutoForwardingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdSettingsAutoForwardingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.autoForwarding.get({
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

export function getPutGmailV1UsersUserIdSettingsAutoForwardingMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/autoForwarding', 'PUT'] as const
}

export function getPutGmailV1UsersUserIdSettingsAutoForwardingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGmailV1UsersUserIdSettingsAutoForwardingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.autoForwarding.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGmailV1UsersUserIdSettingsAutoForwarding<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['autoForwarding']['put']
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
  const mutationDefaults = getPutGmailV1UsersUserIdSettingsAutoForwardingMutationOptions<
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

export function getGmailV1UsersUserIdSettingsCseIdentitiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<
    ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/cse/identities',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGmailV1UsersUserIdSettingsCseIdentitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<
    ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdSettingsCseIdentitiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.cse.identities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsCseIdentities<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsCseIdentitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGmailV1UsersUserIdSettingsCseIdentitiesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.cse.identities.get({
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

export function getPostGmailV1UsersUserIdSettingsCseIdentitiesMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/cse/identities', 'POST'] as const
}

export function getPostGmailV1UsersUserIdSettingsCseIdentitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdSettingsCseIdentitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.cse.identities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdSettingsCseIdentities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdSettingsCseIdentitiesMutationOptions<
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

export function getGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>[0]
  >,
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/cse/identities/{cseEmailAddress}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.cse.identities(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddress<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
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
                  ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.cse.identities(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressMutationKey() {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/cse/identities/{cseEmailAddress}',
    'DELETE',
  ] as const
}

export function getDeleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.cse.identities(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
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
    getDeleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressMutationOptions<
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

export function getPatchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddressMutationKey() {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/cse/identities/{emailAddress}',
    'PATCH',
  ] as const
}

export function getPatchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.cse.identities(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['cse']['identities']
              >['patch']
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
    getPatchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddressMutationOptions<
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

export function getGmailV1UsersUserIdSettingsCseKeypairsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<
    ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/cse/keypairs',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGmailV1UsersUserIdSettingsCseKeypairsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<
    ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdSettingsCseKeypairsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.cse.keypairs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsCseKeypairs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsCseKeypairsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGmailV1UsersUserIdSettingsCseKeypairsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.cse.keypairs.get({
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

export function getPostGmailV1UsersUserIdSettingsCseKeypairsMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/cse/keypairs', 'POST'] as const
}

export function getPostGmailV1UsersUserIdSettingsCseKeypairsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdSettingsCseKeypairsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.cse.keypairs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdSettingsCseKeypairs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdSettingsCseKeypairsMutationOptions<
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

export function getGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']>[0]
  >,
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/cse/keypairs/{keyPairId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.cse.keypairs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsCseKeypairsKeyPairId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']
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
                  ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['cse']['keypairs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.cse.keypairs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGmailV1UsersUserIdSettingsDelegatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/delegates', toValue(params)] as const
}

export function getGmailV1UsersUserIdSettingsDelegatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdSettingsDelegatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.delegates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsDelegates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsDelegatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdSettingsDelegatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.delegates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGmailV1UsersUserIdSettingsDelegatesMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/delegates', 'POST'] as const
}

export function getPostGmailV1UsersUserIdSettingsDelegatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdSettingsDelegatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.delegates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdSettingsDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['delegates']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdSettingsDelegatesMutationOptions<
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

export function getGmailV1UsersUserIdSettingsDelegatesDelegateEmailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>[0]
  >,
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/delegates/{delegateEmail}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGmailV1UsersUserIdSettingsDelegatesDelegateEmailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGmailV1UsersUserIdSettingsDelegatesDelegateEmailQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.delegates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsDelegatesDelegateEmail<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsDelegatesDelegateEmailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGmailV1UsersUserIdSettingsDelegatesDelegateEmailQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.delegates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteGmailV1UsersUserIdSettingsDelegatesDelegateEmailMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/delegates/{delegateEmail}', 'DELETE'] as const
}

export function getDeleteGmailV1UsersUserIdSettingsDelegatesDelegateEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGmailV1UsersUserIdSettingsDelegatesDelegateEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.delegates(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGmailV1UsersUserIdSettingsDelegatesDelegateEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['delegates']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['delegates']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['delegates']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['delegates']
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
  const mutationDefaults = getDeleteGmailV1UsersUserIdSettingsDelegatesDelegateEmailMutationOptions<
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

export function getGmailV1UsersUserIdSettingsFiltersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/filters', toValue(params)] as const
}

export function getGmailV1UsersUserIdSettingsFiltersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdSettingsFiltersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.filters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsFilters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsFiltersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdSettingsFiltersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.filters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGmailV1UsersUserIdSettingsFiltersMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/filters', 'POST'] as const
}

export function getPostGmailV1UsersUserIdSettingsFiltersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdSettingsFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.filters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdSettingsFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['filters']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdSettingsFiltersMutationOptions<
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

export function getGmailV1UsersUserIdSettingsFiltersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>[0]
  >,
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/filters/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGmailV1UsersUserIdSettingsFiltersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdSettingsFiltersIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.filters(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsFiltersId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsFiltersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdSettingsFiltersIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.filters(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteGmailV1UsersUserIdSettingsFiltersIdMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/filters/{id}', 'DELETE'] as const
}

export function getDeleteGmailV1UsersUserIdSettingsFiltersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGmailV1UsersUserIdSettingsFiltersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.filters(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGmailV1UsersUserIdSettingsFiltersId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['filters']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['filters']>['delete']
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
  const mutationDefaults = getDeleteGmailV1UsersUserIdSettingsFiltersIdMutationOptions<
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

export function getGmailV1UsersUserIdSettingsForwardingAddressesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/forwardingAddresses',
    toValue(params),
  ] as const
}

export function getGmailV1UsersUserIdSettingsForwardingAddressesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<
    ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdSettingsForwardingAddressesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.forwardingAddresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsForwardingAddresses<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsForwardingAddressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdSettingsForwardingAddressesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.forwardingAddresses.get({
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

export function getPostGmailV1UsersUserIdSettingsForwardingAddressesMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/forwardingAddresses', 'POST'] as const
}

export function getPostGmailV1UsersUserIdSettingsForwardingAddressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdSettingsForwardingAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.forwardingAddresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdSettingsForwardingAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdSettingsForwardingAddressesMutationOptions<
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

export function getGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']>[0]
  >,
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/forwardingAddresses/{forwardingEmail}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.forwardingAddresses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmail<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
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
                  ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.forwardingAddresses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailMutationKey() {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/forwardingAddresses/{forwardingEmail}',
    'DELETE',
  ] as const
}

export function getDeleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.forwardingAddresses(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['forwardingAddresses']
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
    getDeleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailMutationOptions<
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

export function getGmailV1UsersUserIdSettingsImapQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/imap', toValue(params)] as const
}

export function getGmailV1UsersUserIdSettingsImapQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdSettingsImapQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.imap.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsImap<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsImapQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdSettingsImapQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.imap.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGmailV1UsersUserIdSettingsImapMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/imap', 'PUT'] as const
}

export function getPutGmailV1UsersUserIdSettingsImapMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']>[0]
      options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGmailV1UsersUserIdSettingsImapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.imap.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGmailV1UsersUserIdSettingsImap<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['imap']['put']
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
  const mutationDefaults = getPutGmailV1UsersUserIdSettingsImapMutationOptions<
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

export function getGmailV1UsersUserIdSettingsLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/language', toValue(params)] as const
}

export function getGmailV1UsersUserIdSettingsLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['language']['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdSettingsLanguageQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.language.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsLanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['language']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdSettingsLanguageQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.language.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGmailV1UsersUserIdSettingsLanguageMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/language', 'PUT'] as const
}

export function getPutGmailV1UsersUserIdSettingsLanguageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGmailV1UsersUserIdSettingsLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.language.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGmailV1UsersUserIdSettingsLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['language']['put']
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
  const mutationDefaults = getPutGmailV1UsersUserIdSettingsLanguageMutationOptions<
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

export function getGmailV1UsersUserIdSettingsPopQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/pop', toValue(params)] as const
}

export function getGmailV1UsersUserIdSettingsPopQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdSettingsPopQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.pop.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsPop<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsPopQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdSettingsPopQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.pop.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGmailV1UsersUserIdSettingsPopMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/pop', 'PUT'] as const
}

export function getPutGmailV1UsersUserIdSettingsPopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']>[0]
      options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGmailV1UsersUserIdSettingsPopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.pop.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGmailV1UsersUserIdSettingsPop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['pop']['put']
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
  const mutationDefaults = getPutGmailV1UsersUserIdSettingsPopMutationOptions<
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

export function getGmailV1UsersUserIdSettingsSendAsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/sendAs', toValue(params)] as const
}

export function getGmailV1UsersUserIdSettingsSendAsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdSettingsSendAsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.sendAs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsSendAs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsSendAsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdSettingsSendAsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.sendAs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGmailV1UsersUserIdSettingsSendAsMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/sendAs', 'POST'] as const
}

export function getPostGmailV1UsersUserIdSettingsSendAsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdSettingsSendAsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.sendAs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdSettingsSendAs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdSettingsSendAsMutationOptions<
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

export function getGmailV1UsersUserIdSettingsSendAsSendAsEmailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGmailV1UsersUserIdSettingsSendAsSendAsEmailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGmailV1UsersUserIdSettingsSendAsSendAsEmailQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.sendAs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsSendAsSendAsEmail<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsSendAsSendAsEmailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGmailV1UsersUserIdSettingsSendAsSendAsEmailQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.sendAs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGmailV1UsersUserIdSettingsSendAsSendAsEmailMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}', 'PUT'] as const
}

export function getPutGmailV1UsersUserIdSettingsSendAsSendAsEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGmailV1UsersUserIdSettingsSendAsSendAsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.sendAs(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGmailV1UsersUserIdSettingsSendAsSendAsEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['put']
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
  const mutationDefaults = getPutGmailV1UsersUserIdSettingsSendAsSendAsEmailMutationOptions<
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

export function getDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmailMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}', 'DELETE'] as const
}

export function getDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.sendAs(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['delete']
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
  const mutationDefaults = getDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmailMutationOptions<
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

export function getPatchGmailV1UsersUserIdSettingsSendAsSendAsEmailMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}', 'PATCH'] as const
}

export function getPatchGmailV1UsersUserIdSettingsSendAsSendAsEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGmailV1UsersUserIdSettingsSendAsSendAsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.sendAs(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGmailV1UsersUserIdSettingsSendAsSendAsEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['patch']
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
  const mutationDefaults = getPatchGmailV1UsersUserIdSettingsSendAsSendAsEmailMutationOptions<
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

export function getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/smimeInfo',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.sendAs(toValue(params2))
        .smimeInfo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
        >['smimeInfo']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
        >['smimeInfo']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                >['smimeInfo']['get']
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
                  ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                >['smimeInfo']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.sendAs(toValue(params2))
          .smimeInfo.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoMutationKey() {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/smimeInfo',
    'POST',
  ] as const
}

export function getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
        >['smimeInfo']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
          >['smimeInfo']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
        >['smimeInfo']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
        >['smimeInfo']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.sendAs(toValue(params2))
        .smimeInfo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
        >['smimeInfo']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                >['smimeInfo']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['smimeInfo']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['smimeInfo']['post']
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
    getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoMutationOptions<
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

export function getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
    >[0]
  >,
) {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/smimeInfo/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.sendAs(toValue(params2))
        .smimeInfo(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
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
                    ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                  >['smimeInfo']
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
                    ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                  >['smimeInfo']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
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
        getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.sendAs(toValue(params2))
          .smimeInfo(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdMutationKey() {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/smimeInfo/{id}',
    'DELETE',
  ] as const
}

export function getDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.sendAs(toValue(params2))
        .smimeInfo(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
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
                    ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                  >['smimeInfo']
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
                  ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                >['smimeInfo']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                >['smimeInfo']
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
    getDeleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdMutationOptions<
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

export function getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefaultMutationKey() {
  return [
    'gmail',
    '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/smimeInfo/{id}/setDefault',
    'POST',
  ] as const
}

export function getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefaultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
        >['setDefault']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
          >['setDefault']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
        >['setDefault']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
        >['setDefault']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.sendAs(toValue(params2))
        .smimeInfo(toValue(params3))
        .setDefault.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefault<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
        >['setDefault']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['smimeInfo']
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
                    ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                  >['smimeInfo']
                >['setDefault']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                >['smimeInfo']
              >['setDefault']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                >['smimeInfo']
              >['setDefault']['post']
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
    getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefaultMutationOptions<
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

export function getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailVerifyMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/sendAs/{sendAsEmail}/verify', 'POST'] as const
}

export function getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailVerifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['verify']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
          >['verify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['verify']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['verify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.sendAs(toValue(params2))
        .verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdSettingsSendAsSendAsEmailVerify<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>['verify']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
                >['verify']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['verify']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.gmail.v1.users>['settings']['sendAs']
              >['verify']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdSettingsSendAsSendAsEmailVerifyMutationOptions<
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

export function getGmailV1UsersUserIdSettingsVacationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
) {
  return ['gmail', '/gmail/v1/users/{userId}/settings/vacation', toValue(params)] as const
}

export function getGmailV1UsersUserIdSettingsVacationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdSettingsVacationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.vacation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdSettingsVacation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdSettingsVacationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdSettingsVacationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .settings.vacation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGmailV1UsersUserIdSettingsVacationMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/settings/vacation', 'PUT'] as const
}

export function getPutGmailV1UsersUserIdSettingsVacationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGmailV1UsersUserIdSettingsVacationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .settings.vacation.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGmailV1UsersUserIdSettingsVacation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.gmail.v1.users>['settings']['vacation']['put']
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
  const mutationDefaults = getPutGmailV1UsersUserIdSettingsVacationMutationOptions<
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

export function getPostGmailV1UsersUserIdStopMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/stop', 'POST'] as const
}

export function getPostGmailV1UsersUserIdStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.gmail.v1.users>['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.gmail.v1.users>['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1.users(toValue(params)).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['stop']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.gmail.v1.users>['stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.gmail.v1.users>['stop']['post']>[1]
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
  const mutationDefaults = getPostGmailV1UsersUserIdStopMutationOptions<TError, TOnMutateResult>(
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

export function getGmailV1UsersUserIdThreadsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['threads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gmail', '/gmail/v1/users/{userId}/threads', toValue(params), keyArgs] as const
}

export function getGmailV1UsersUserIdThreadsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.gmail.v1.users>['threads']['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdThreadsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .threads.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdThreads<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdThreadsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.gmail.v1.users>['threads']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGmailV1UsersUserIdThreadsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .threads.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGmailV1UsersUserIdThreadsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'gmail',
    '/gmail/v1/users/{userId}/threads/{id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getGmailV1UsersUserIdThreadsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>[0],
) {
  return {
    queryKey: computed(() => getGmailV1UsersUserIdThreadsIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .threads(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGmailV1UsersUserIdThreadsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGmailV1UsersUserIdThreadsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGmailV1UsersUserIdThreadsIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gmail.v1
          .users(toValue(params))
          .threads(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteGmailV1UsersUserIdThreadsIdMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/threads/{id}', 'DELETE'] as const
}

export function getDeleteGmailV1UsersUserIdThreadsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGmailV1UsersUserIdThreadsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .threads(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGmailV1UsersUserIdThreadsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['delete']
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
  const mutationDefaults = getDeleteGmailV1UsersUserIdThreadsIdMutationOptions<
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

export function getPostGmailV1UsersUserIdThreadsIdModifyMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/threads/{id}/modify', 'POST'] as const
}

export function getPostGmailV1UsersUserIdThreadsIdModifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdThreadsIdModifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .threads(toValue(params2))
        .modify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdThreadsIdModify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['modify']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdThreadsIdModifyMutationOptions<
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

export function getPostGmailV1UsersUserIdThreadsIdTrashMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/threads/{id}/trash', 'POST'] as const
}

export function getPostGmailV1UsersUserIdThreadsIdTrashMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdThreadsIdTrashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .threads(toValue(params2))
        .trash.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdThreadsIdTrash<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['trash']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdThreadsIdTrashMutationOptions<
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

export function getPostGmailV1UsersUserIdThreadsIdUntrashMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/threads/{id}/untrash', 'POST'] as const
}

export function getPostGmailV1UsersUserIdThreadsIdUntrashMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdThreadsIdUntrashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1
        .users(toValue(params))
        .threads(toValue(params2))
        .untrash.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdThreadsIdUntrash<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.gmail.v1.users>['threads']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.gmail.v1.users>['threads']>['untrash']['post']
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
  const mutationDefaults = getPostGmailV1UsersUserIdThreadsIdUntrashMutationOptions<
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

export function getPostGmailV1UsersUserIdWatchMutationKey() {
  return ['gmail', '/gmail/v1/users/{userId}/watch', 'POST'] as const
}

export function getPostGmailV1UsersUserIdWatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['watch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.gmail.v1.users>['watch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.gmail.v1.users>['watch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGmailV1UsersUserIdWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.gmail.v1.users(toValue(params)).watch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGmailV1UsersUserIdWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.gmail.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.gmail.v1.users>['watch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.gmail.v1.users>['watch']['post']>[0]
            options?: Parameters<ReturnType<typeof client.gmail.v1.users>['watch']['post']>[1]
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
  const mutationDefaults = getPostGmailV1UsersUserIdWatchMutationOptions<TError, TOnMutateResult>(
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
