import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getActivityKey() {
  return ['activity'] as const
}

export function getEmailKey() {
  return ['email'] as const
}

export function getEmailListsKey() {
  return ['email-lists'] as const
}

export function getFormsKey() {
  return ['forms'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getRecipientsKey() {
  return ['recipients'] as const
}

export function getResourcesKey() {
  return ['resources'] as const
}

export function getSharesKey() {
  return ['shares'] as const
}

export function getSshKeysKey() {
  return ['ssh-keys'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getAccountQueryKey(options: Parameters<typeof client.account.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account', keyArgs] as const
}

export function getAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options: Parameters<typeof client.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountQueryKey>
  >({
    queryKey: getAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchAccountMutationKey() {
  return ['account', '/account', 'PATCH'] as const
}

export function getPatchAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.patch>[0]
      options: Parameters<typeof client.account.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.patch>[0]
          options: Parameters<typeof client.account.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActivitySessionQueryKey(
  options: Parameters<typeof client.activity.session.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['activity', '/activity/session', keyArgs] as const
}

export function getActivitySessionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.activity.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity.session.get>>['error'], null>,
>(options: Parameters<typeof client.activity.session.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.activity.session.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActivitySessionQueryKey>
  >({
    queryKey: getActivitySessionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.activity.session.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActivitySession<
  TData = Extract<Awaited<ReturnType<typeof client.activity.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity.session.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.activity.session.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActivitySessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.activity.session.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActivitySessionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActivitySession<
  TData = Extract<Awaited<ReturnType<typeof client.activity.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity.session.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.activity.session.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActivitySessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.activity.session.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActivitySessionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getActivityWebhooksQueryKey(
  options: Parameters<typeof client.activity.webhooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['activity', '/activity/webhooks', keyArgs] as const
}

export function getActivityWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.activity.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity.webhooks.get>>['error'], null>,
>(options: Parameters<typeof client.activity.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.activity.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActivityWebhooksQueryKey>
  >({
    queryKey: getActivityWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.activity.webhooks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActivityWebhooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.activity.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity.webhooks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.activity.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActivityWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.activity.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActivityWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActivityWebhooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.activity.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity.webhooks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.activity.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActivityWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.activity.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActivityWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEmailListsQueryKey(
  options: Parameters<(typeof client)['email-lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['email-lists', '/email-lists', keyArgs] as const
}

export function getEmailListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['email-lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['email-lists']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['email-lists']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['email-lists']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailListsQueryKey>
  >({
    queryKey: getEmailListsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['email-lists'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEmailLists<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['email-lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['email-lists']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['email-lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['email-lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEmailListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmailLists<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['email-lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['email-lists']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['email-lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['email-lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEmailListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEmailListsMutationKey() {
  return ['email-lists', '/email-lists', 'POST'] as const
}

export function getPostEmailListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['email-lists']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['email-lists']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['email-lists']['post']>[0]
      options: Parameters<(typeof client)['email-lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['email-lists'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailLists<
  TError = Exclude<Awaited<ReturnType<(typeof client)['email-lists']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['email-lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['email-lists']['post']>[0]
          options: Parameters<(typeof client)['email-lists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmailListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEmailListsIdQueryKey(
  params: Parameters<(typeof client)['email-lists']>[0],
  options: Parameters<ReturnType<(typeof client)['email-lists']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['email-lists', '/email-lists/{id}', params, keyArgs] as const
}

export function getEmailListsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['email-lists']>[0],
  options: Parameters<ReturnType<(typeof client)['email-lists']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmailListsIdQueryKey>
  >({
    queryKey: getEmailListsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['email-lists'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEmailListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['email-lists']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['email-lists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEmailListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmailListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['email-lists']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['email-lists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEmailListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteEmailListsIdMutationKey() {
  return ['email-lists', '/email-lists/{id}', 'DELETE'] as const
}

export function getDeleteEmailListsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['email-lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['email-lists']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client)['email-lists']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEmailListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['email-lists'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEmailListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['email-lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['email-lists']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client)['email-lists']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEmailListsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchEmailListsIdMutationKey() {
  return ['email-lists', '/email-lists/{id}', 'PATCH'] as const
}

export function getPatchEmailListsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['email-lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['email-lists']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client)['email-lists']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEmailListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['email-lists'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEmailListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['email-lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['email-lists']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['email-lists']>['patch']>[0]
          options: Parameters<ReturnType<(typeof client)['email-lists']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEmailListsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailReferralMutationKey() {
  return ['email', '/email/referral', 'POST'] as const
}

export function getPostEmailReferralMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.email.referral.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.email.referral.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.email.referral.post>[0]
      options: Parameters<typeof client.email.referral.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailReferralMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email.referral.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailReferral<
  TError = Exclude<Awaited<ReturnType<typeof client.email.referral.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.email.referral.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.email.referral.post>[0]
          options: Parameters<typeof client.email.referral.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmailReferralMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailWelcomeUsernameMutationKey() {
  return ['email', '/email/welcome/{username}', 'POST'] as const
}

export function getPostEmailWelcomeUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.welcome>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.email.welcome>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.email.welcome>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.email.welcome>['post']>[0]
      options: Parameters<ReturnType<typeof client.email.welcome>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailWelcomeUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email.welcome(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailWelcomeUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.welcome>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.email.welcome>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.email.welcome>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.email.welcome>['post']>[0]
          options: Parameters<ReturnType<typeof client.email.welcome>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmailWelcomeUsernameMutationOptions<TError, TOnMutateResult>(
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

export function getFormsQueryKey(options: Parameters<typeof client.forms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['forms', '/forms', keyArgs] as const
}

export function getFormsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forms.get>>['error'], null>,
>(options: Parameters<typeof client.forms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFormsQueryKey>
  >({
    queryKey: getFormsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.forms.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useForms<
  TData = Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forms.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.forms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFormsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseForms<
  TData = Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forms.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.forms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFormsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFormsEntriesIdQueryKey(
  params: Parameters<typeof client.forms.entries>[0],
  options: Parameters<ReturnType<typeof client.forms.entries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['forms', '/forms/entries/{id}', params, keyArgs] as const
}

export function getFormsEntriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forms.entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forms.entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forms.entries>[0],
  options: Parameters<ReturnType<typeof client.forms.entries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.forms.entries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormsEntriesIdQueryKey>
  >({
    queryKey: getFormsEntriesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.forms
        .entries(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormsEntriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forms.entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forms.entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forms.entries>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.forms.entries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormsEntriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.forms.entries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFormsEntriesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormsEntriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forms.entries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forms.entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forms.entries>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.forms.entries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormsEntriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.forms.entries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFormsEntriesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteFormsEntriesIdMutationKey() {
  return ['forms', '/forms/entries/{id}', 'DELETE'] as const
}

export function getDeleteFormsEntriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forms.entries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.forms.entries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.forms.entries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.forms.entries>['delete']>[0]
      options: Parameters<ReturnType<typeof client.forms.entries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFormsEntriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.forms.entries(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFormsEntriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forms.entries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.forms.entries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.forms.entries>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.forms.entries>['delete']>[0]
          options: Parameters<ReturnType<typeof client.forms.entries>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFormsEntriesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFormsIdQueryKey(
  params: Parameters<typeof client.forms>[0],
  options: Parameters<ReturnType<typeof client.forms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['forms', '/forms/{id}', params, keyArgs] as const
}

export function getFormsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.forms>[0],
  options: Parameters<ReturnType<typeof client.forms>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFormsIdQueryKey>
  >({
    queryKey: getFormsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .forms(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.forms>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.forms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFormsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.forms>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.forms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFormsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchFormsIdMutationKey() {
  return ['forms', '/forms/{id}', 'PATCH'] as const
}

export function getPatchFormsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.forms>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.forms>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.forms>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.forms>['patch']>[0]
      options: Parameters<ReturnType<typeof client.forms>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFormsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.forms(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFormsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.forms>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.forms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.forms>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.forms>['patch']>[0]
          options: Parameters<ReturnType<typeof client.forms>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFormsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationsQueryKey(options: Parameters<typeof client.notifications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications', keyArgs] as const
}

export function getNotificationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(options: Parameters<typeof client.notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsQueryKey>
  >({
    queryKey: getNotificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNotificationsMutationKey() {
  return ['notifications', '/notifications', 'POST'] as const
}

export function getPostNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notifications.post>[0]
      options: Parameters<typeof client.notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.notifications.post>[0]
          options: Parameters<typeof client.notifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationsIdQueryKey(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/{id}', params, keyArgs] as const
}

export function getNotificationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: Parameters<ReturnType<typeof client.notifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdQueryKey>
  >({
    queryKey: getNotificationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNotificationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNotificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNotificationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteNotificationsIdMutationKey() {
  return ['notifications', '/notifications/{id}', 'DELETE'] as const
}

export function getDeleteNotificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notifications>['delete']>[0]
      options: Parameters<ReturnType<typeof client.notifications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.notifications>['delete']>[0]
          options: Parameters<ReturnType<typeof client.notifications>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNotificationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchNotificationsIdMutationKey() {
  return ['notifications', '/notifications/{id}', 'PATCH'] as const
}

export function getPatchNotificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notifications>['patch']>[0]
      options: Parameters<ReturnType<typeof client.notifications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNotificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.notifications>['patch']>[0]
          options: Parameters<ReturnType<typeof client.notifications>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNotificationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRecipientsSharesInvitesShareIdMutationKey() {
  return ['recipients', '/recipients/shares/invites/{shareId}', 'POST'] as const
}

export function getPostRecipientsSharesInvitesShareIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipients.shares.invites>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recipients.shares.invites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipients.shares.invites>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.recipients.shares.invites>['post']>[0]
      options: Parameters<ReturnType<typeof client.recipients.shares.invites>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipientsSharesInvitesShareIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipients.shares.invites(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipientsSharesInvitesShareId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipients.shares.invites>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.recipients.shares.invites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipients.shares.invites>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.recipients.shares.invites>['post']>[0]
          options: Parameters<ReturnType<typeof client.recipients.shares.invites>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipientsSharesInvitesShareIdMutationOptions<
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

export function getResourcesQueryKey(options: Parameters<typeof client.resources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources', keyArgs] as const
}

export function getResourcesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(options: Parameters<typeof client.resources.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesQueryKey>
  >({
    queryKey: getResourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResources<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResources<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostResourcesMutationKey() {
  return ['resources', '/resources', 'POST'] as const
}

export function getPostResourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.resources.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.resources.post>[0]
      options: Parameters<typeof client.resources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResources<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.resources.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.resources.post>[0]
          options: Parameters<typeof client.resources.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteResourcesMutationKey() {
  return ['resources', '/resources', 'DELETE'] as const
}

export function getDeleteResourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.resources.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.resources.delete>[0]
      options: Parameters<typeof client.resources.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteResources<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.resources.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.resources.delete>[0]
          options: Parameters<typeof client.resources.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteResourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostResourcesCompressMutationKey() {
  return ['resources', '/resources/compress', 'POST'] as const
}

export function getPostResourcesCompressMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.compress.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.resources.compress.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.resources.compress.post>[0]
      options: Parameters<typeof client.resources.compress.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourcesCompressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources.compress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResourcesCompress<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.compress.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.resources.compress.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.resources.compress.post>[0]
          options: Parameters<typeof client.resources.compress.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResourcesCompressMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostResourcesCopyMutationKey() {
  return ['resources', '/resources/copy', 'POST'] as const
}

export function getPostResourcesCopyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.copy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.resources.copy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.resources.copy.post>[0]
      options: Parameters<typeof client.resources.copy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourcesCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources.copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResourcesCopy<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.copy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.resources.copy.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.resources.copy.post>[0]
          options: Parameters<typeof client.resources.copy.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResourcesCopyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getResourcesDownloadQueryKey(
  options: Parameters<typeof client.resources.download.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/download', keyArgs] as const
}

export function getResourcesDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.download.get>>['error'], null>,
>(options: Parameters<typeof client.resources.download.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.resources.download.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesDownloadQueryKey>
  >({
    queryKey: getResourcesDownloadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources.download.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesDownload<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.download.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.resources.download.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.resources.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getResourcesDownloadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesDownload<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.download.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.download.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.resources.download.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.resources.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getResourcesDownloadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostResourcesExtractMutationKey() {
  return ['resources', '/resources/extract', 'POST'] as const
}

export function getPostResourcesExtractMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.extract.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.resources.extract.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.resources.extract.post>[0]
      options: Parameters<typeof client.resources.extract.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourcesExtractMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources.extract.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResourcesExtract<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.extract.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.resources.extract.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.resources.extract.post>[0]
          options: Parameters<typeof client.resources.extract.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResourcesExtractMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getResourcesListQueryKey(options: Parameters<typeof client.resources.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/list', keyArgs] as const
}

export function getResourcesListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.resources.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.list.get>>['error'], null>,
>(options: Parameters<typeof client.resources.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.resources.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesListQueryKey>
  >({
    queryKey: getResourcesListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesList<
  TData = Extract<Awaited<ReturnType<typeof client.resources.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.list.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.resources.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.resources.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getResourcesListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesList<
  TData = Extract<Awaited<ReturnType<typeof client.resources.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.list.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.resources.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.resources.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getResourcesListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getResourcesListIdQueryKey(
  params: Parameters<typeof client.resources.list>[0],
  options: Parameters<ReturnType<typeof client.resources.list>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/list/{id}', params, keyArgs] as const
}

export function getResourcesListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.list>[0],
  options: Parameters<ReturnType<typeof client.resources.list>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources.list>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesListIdQueryKey>
  >({
    queryKey: getResourcesListIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources
        .list(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.list>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.list>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.resources.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getResourcesListIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.list>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.list>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.list>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.resources.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getResourcesListIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostResourcesMoveMutationKey() {
  return ['resources', '/resources/move', 'POST'] as const
}

export function getPostResourcesMoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.move.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.resources.move.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.resources.move.post>[0]
      options: Parameters<typeof client.resources.move.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourcesMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources.move.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResourcesMove<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.move.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.resources.move.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.resources.move.post>[0]
          options: Parameters<typeof client.resources.move.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResourcesMoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getResourcesPreviewQueryKey(
  options: Parameters<typeof client.resources.preview.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/preview', keyArgs] as const
}

export function getResourcesPreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.preview.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.preview.get>>['error'], null>,
>(options: Parameters<typeof client.resources.preview.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.resources.preview.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesPreviewQueryKey>
  >({
    queryKey: getResourcesPreviewQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources.preview.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesPreview<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.preview.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.preview.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.resources.preview.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.resources.preview.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getResourcesPreviewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesPreview<
  TData = Extract<
    Awaited<ReturnType<typeof client.resources.preview.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.preview.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.resources.preview.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.resources.preview.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getResourcesPreviewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostResourcesUploadMutationKey() {
  return ['resources', '/resources/upload', 'POST'] as const
}

export function getPostResourcesUploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.resources.upload.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.resources.upload.post>[0]
      options: Parameters<typeof client.resources.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourcesUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResourcesUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.resources.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.resources.upload.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.resources.upload.post>[0]
          options: Parameters<typeof client.resources.upload.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResourcesUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getResourcesIdQueryKey(
  params: Parameters<typeof client.resources>[0],
  options: Parameters<ReturnType<typeof client.resources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/{id}', params, keyArgs] as const
}

export function getResourcesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options: Parameters<ReturnType<typeof client.resources>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesIdQueryKey>
  >({
    queryKey: getResourcesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .resources(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.resources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getResourcesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.resources>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.resources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getResourcesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteResourcesIdMutationKey() {
  return ['resources', '/resources/{id}', 'DELETE'] as const
}

export function getDeleteResourcesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.resources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.resources>['delete']>[0]
      options: Parameters<ReturnType<typeof client.resources>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteResourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteResourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.resources>['delete']>[0]
          options: Parameters<ReturnType<typeof client.resources>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteResourcesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchResourcesIdMutationKey() {
  return ['resources', '/resources/{id}', 'PATCH'] as const
}

export function getPatchResourcesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.resources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.resources>['patch']>[0]
      options: Parameters<ReturnType<typeof client.resources>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchResourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resources(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchResourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.resources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.resources>['patch']>[0]
          options: Parameters<ReturnType<typeof client.resources>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchResourcesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSharesQueryKey(options: Parameters<typeof client.shares.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shares', '/shares', keyArgs] as const
}

export function getSharesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.shares.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shares.get>>['error'], null>,
>(options: Parameters<typeof client.shares.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shares.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSharesQueryKey>
  >({
    queryKey: getSharesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shares.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShares<
  TData = Extract<Awaited<ReturnType<typeof client.shares.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shares.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shares.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shares.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSharesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShares<
  TData = Extract<Awaited<ReturnType<typeof client.shares.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shares.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shares.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shares.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSharesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSharesMutationKey() {
  return ['shares', '/shares', 'POST'] as const
}

export function getPostSharesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shares.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shares.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.shares.post>[0]
      options: Parameters<typeof client.shares.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shares.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShares<
  TError = Exclude<Awaited<ReturnType<typeof client.shares.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.shares.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.shares.post>[0]
          options: Parameters<typeof client.shares.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSharesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSharesCompleteSendIdMutationKey() {
  return ['shares', '/shares/complete-send/{id}', 'POST'] as const
}

export function getPostSharesCompleteSendIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.shares)['complete-send']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.shares)['complete-send']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.shares)['complete-send']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.shares)['complete-send']>['post']>[0]
      options: Parameters<ReturnType<(typeof client.shares)['complete-send']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSharesCompleteSendIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shares['complete-send'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSharesCompleteSendId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.shares)['complete-send']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.shares)['complete-send']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.shares)['complete-send']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.shares)['complete-send']>['post']>[0]
          options: Parameters<ReturnType<(typeof client.shares)['complete-send']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSharesCompleteSendIdMutationOptions<TError, TOnMutateResult>(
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

export function getSharesIdQueryKey(
  params: Parameters<typeof client.shares>[0],
  options: Parameters<ReturnType<typeof client.shares>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shares', '/shares/{id}', params, keyArgs] as const
}

export function getSharesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shares>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shares>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shares>[0],
  options: Parameters<ReturnType<typeof client.shares>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.shares>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSharesIdQueryKey>
  >({
    queryKey: getSharesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shares(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSharesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shares>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shares>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shares>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shares>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shares>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSharesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSharesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shares>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shares>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shares>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shares>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.shares>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSharesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSharesIdMutationKey() {
  return ['shares', '/shares/{id}', 'DELETE'] as const
}

export function getDeleteSharesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shares>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shares>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shares>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.shares>['delete']>[0]
      options: Parameters<ReturnType<typeof client.shares>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSharesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shares(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSharesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shares>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shares>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shares>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.shares>['delete']>[0]
          options: Parameters<ReturnType<typeof client.shares>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSharesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSharesIdMutationKey() {
  return ['shares', '/shares/{id}', 'PATCH'] as const
}

export function getPatchSharesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shares>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shares>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shares>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.shares>['patch']>[0]
      options: Parameters<ReturnType<typeof client.shares>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSharesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shares(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSharesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shares>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shares>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shares>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.shares>['patch']>[0]
          options: Parameters<ReturnType<typeof client.shares>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSharesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSshKeysQueryKey(options: Parameters<(typeof client)['ssh-keys']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ssh-keys', '/ssh-keys', keyArgs] as const
}

export function getSshKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['ssh-keys']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSshKeysQueryKey>
  >({
    queryKey: getSshKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['ssh-keys'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSshKeys<
  TData = Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSshKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['ssh-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSshKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSshKeys<
  TData = Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSshKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['ssh-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSshKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSshKeysMutationKey() {
  return ['ssh-keys', '/ssh-keys', 'POST'] as const
}

export function getPostSshKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['ssh-keys']['post']>[0]
      options: Parameters<(typeof client)['ssh-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSshKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ssh-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSshKeys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['ssh-keys']['post']>[0]
          options: Parameters<(typeof client)['ssh-keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSshKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSshKeysIdQueryKey(params: Parameters<(typeof client)['ssh-keys']>[0]) {
  return ['ssh-keys', '/ssh-keys/{id}', params] as const
}

export function getSshKeysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['ssh-keys']>[0],
  options: Parameters<ReturnType<(typeof client)['ssh-keys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSshKeysIdQueryKey>
  >({
    queryKey: getSshKeysIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['ssh-keys'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSshKeysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['ssh-keys']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSshKeysIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['ssh-keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSshKeysIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSshKeysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['ssh-keys']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSshKeysIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['ssh-keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSshKeysIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSshKeysIdMutationKey() {
  return ['ssh-keys', '/ssh-keys/{id}', 'DELETE'] as const
}

export function getDeleteSshKeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['ssh-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['ssh-keys']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client)['ssh-keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSshKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ssh-keys'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSshKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['ssh-keys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['ssh-keys']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client)['ssh-keys']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSshKeysIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersQueryKey(options: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdQueryKey(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}', params, keyArgs] as const
}

export function getUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdQueryKey>
  >({
    queryKey: getUsersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteUsersIdMutationKey() {
  return ['users', '/users/{id}', 'DELETE'] as const
}

export function getDeleteUsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
          options: Parameters<ReturnType<typeof client.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersIdMutationKey() {
  return ['users', '/users/{id}', 'PATCH'] as const
}

export function getPatchUsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['patch']>[0]
          options: Parameters<ReturnType<typeof client.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksQueryKey(options: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function getWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options: Parameters<typeof client.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksQueryKey>
  >({
    queryKey: getWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.post>[0]
          options: Parameters<typeof client.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebhooksRegenerateTokenIdMutationKey() {
  return ['webhooks', '/webhooks/regenerate-token/{id}', 'POST'] as const
}

export function getPostWebhooksRegenerateTokenIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.webhooks)['regenerate-token']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.webhooks)['regenerate-token']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.webhooks)['regenerate-token']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.webhooks)['regenerate-token']>['post']>[0]
      options: Parameters<ReturnType<(typeof client.webhooks)['regenerate-token']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksRegenerateTokenIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks['regenerate-token'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksRegenerateTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.webhooks)['regenerate-token']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.webhooks)['regenerate-token']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.webhooks)['regenerate-token']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.webhooks)['regenerate-token']>['post']>[0]
          options: Parameters<ReturnType<(typeof client.webhooks)['regenerate-token']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksRegenerateTokenIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostWebhooksResendActivityIdMutationKey() {
  return ['webhooks', '/webhooks/resend/{activityId}', 'POST'] as const
}

export function getPostWebhooksResendActivityIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.resend>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks.resend>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks.resend>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks.resend>['post']>[0]
      options: Parameters<ReturnType<typeof client.webhooks.resend>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksResendActivityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.resend(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksResendActivityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks.resend>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks.resend>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks.resend>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks.resend>['post']>[0]
          options: Parameters<ReturnType<typeof client.webhooks.resend>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksResendActivityIdMutationOptions<TError, TOnMutateResult>(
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

export function getWebhooksIdQueryKey(
  params: Parameters<typeof client.webhooks>[0],
  options: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks/{id}', params, keyArgs] as const
}

export function getWebhooksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksIdQueryKey>
  >({
    queryKey: getWebhooksIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWebhooksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWebhooksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteWebhooksIdMutationKey() {
  return ['webhooks', '/webhooks/{id}', 'DELETE'] as const
}

export function getDeleteWebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
          options: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchWebhooksIdMutationKey() {
  return ['webhooks', '/webhooks/{id}', 'PATCH'] as const
}

export function getPatchWebhooksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
      options: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
          options: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
