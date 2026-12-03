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

export function getActionAddPermissionKey() {
  return ['#Action=AddPermission'] as const
}

export function getActionCheckIfPhoneNumberIsOptedOutKey() {
  return ['#Action=CheckIfPhoneNumberIsOptedOut'] as const
}

export function getActionConfirmSubscriptionKey() {
  return ['#Action=ConfirmSubscription'] as const
}

export function getActionCreatePlatformApplicationKey() {
  return ['#Action=CreatePlatformApplication'] as const
}

export function getActionCreatePlatformEndpointKey() {
  return ['#Action=CreatePlatformEndpoint'] as const
}

export function getActionCreateSMSSandboxPhoneNumberKey() {
  return ['#Action=CreateSMSSandboxPhoneNumber'] as const
}

export function getActionCreateTopicKey() {
  return ['#Action=CreateTopic'] as const
}

export function getActionDeleteEndpointKey() {
  return ['#Action=DeleteEndpoint'] as const
}

export function getActionDeletePlatformApplicationKey() {
  return ['#Action=DeletePlatformApplication'] as const
}

export function getActionDeleteSMSSandboxPhoneNumberKey() {
  return ['#Action=DeleteSMSSandboxPhoneNumber'] as const
}

export function getActionDeleteTopicKey() {
  return ['#Action=DeleteTopic'] as const
}

export function getActionGetDataProtectionPolicyKey() {
  return ['#Action=GetDataProtectionPolicy'] as const
}

export function getActionGetEndpointAttributesKey() {
  return ['#Action=GetEndpointAttributes'] as const
}

export function getActionGetPlatformApplicationAttributesKey() {
  return ['#Action=GetPlatformApplicationAttributes'] as const
}

export function getActionGetSMSAttributesKey() {
  return ['#Action=GetSMSAttributes'] as const
}

export function getActionGetSMSSandboxAccountStatusKey() {
  return ['#Action=GetSMSSandboxAccountStatus'] as const
}

export function getActionGetSubscriptionAttributesKey() {
  return ['#Action=GetSubscriptionAttributes'] as const
}

export function getActionGetTopicAttributesKey() {
  return ['#Action=GetTopicAttributes'] as const
}

export function getActionListEndpointsByPlatformApplicationKey() {
  return ['#Action=ListEndpointsByPlatformApplication'] as const
}

export function getActionListOriginationNumbersKey() {
  return ['#Action=ListOriginationNumbers'] as const
}

export function getActionListPhoneNumbersOptedOutKey() {
  return ['#Action=ListPhoneNumbersOptedOut'] as const
}

export function getActionListPlatformApplicationsKey() {
  return ['#Action=ListPlatformApplications'] as const
}

export function getActionListSMSSandboxPhoneNumbersKey() {
  return ['#Action=ListSMSSandboxPhoneNumbers'] as const
}

export function getActionListSubscriptionsKey() {
  return ['#Action=ListSubscriptions'] as const
}

export function getActionListSubscriptionsByTopicKey() {
  return ['#Action=ListSubscriptionsByTopic'] as const
}

export function getActionListTagsForResourceKey() {
  return ['#Action=ListTagsForResource'] as const
}

export function getActionListTopicsKey() {
  return ['#Action=ListTopics'] as const
}

export function getActionOptInPhoneNumberKey() {
  return ['#Action=OptInPhoneNumber'] as const
}

export function getActionPublishKey() {
  return ['#Action=Publish'] as const
}

export function getActionPublishBatchKey() {
  return ['#Action=PublishBatch'] as const
}

export function getActionPutDataProtectionPolicyKey() {
  return ['#Action=PutDataProtectionPolicy'] as const
}

export function getActionRemovePermissionKey() {
  return ['#Action=RemovePermission'] as const
}

export function getActionSetEndpointAttributesKey() {
  return ['#Action=SetEndpointAttributes'] as const
}

export function getActionSetPlatformApplicationAttributesKey() {
  return ['#Action=SetPlatformApplicationAttributes'] as const
}

export function getActionSetSMSAttributesKey() {
  return ['#Action=SetSMSAttributes'] as const
}

export function getActionSetSubscriptionAttributesKey() {
  return ['#Action=SetSubscriptionAttributes'] as const
}

export function getActionSetTopicAttributesKey() {
  return ['#Action=SetTopicAttributes'] as const
}

export function getActionSubscribeKey() {
  return ['#Action=Subscribe'] as const
}

export function getActionTagResourceKey() {
  return ['#Action=TagResource'] as const
}

export function getActionUnsubscribeKey() {
  return ['#Action=Unsubscribe'] as const
}

export function getActionUntagResourceKey() {
  return ['#Action=UntagResource'] as const
}

export function getActionVerifySMSSandboxPhoneNumberKey() {
  return ['#Action=VerifySMSSandboxPhoneNumber'] as const
}

export function getActionAddPermissionQueryKey(
  options: Parameters<(typeof client)['#Action=AddPermission']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AddPermission', '/#Action=AddPermission', keyArgs] as const
}

export function getActionAddPermissionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddPermission']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPermission']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AddPermission']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddPermission']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAddPermissionQueryKey>
  >({
    queryKey: getActionAddPermissionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AddPermission'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAddPermission<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddPermission']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPermission']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddPermission']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAddPermissionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddPermission']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionAddPermissionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionAddPermission<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddPermission']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPermission']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddPermission']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAddPermissionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddPermission']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionAddPermissionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionAddPermissionMutationKey() {
  return ['#Action=AddPermission', '/#Action=AddPermission', 'POST'] as const
}

export function getPostActionAddPermissionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPermission']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddPermission']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AddPermission']['post']>[0]
      options: Parameters<(typeof client)['#Action=AddPermission']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAddPermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AddPermission'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAddPermission<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPermission']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddPermission']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AddPermission']['post']>[0]
          options: Parameters<(typeof client)['#Action=AddPermission']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAddPermissionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCheckIfPhoneNumberIsOptedOutQueryKey(
  options: Parameters<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CheckIfPhoneNumberIsOptedOut',
    '/#Action=CheckIfPhoneNumberIsOptedOut',
    keyArgs,
  ] as const
}

export function getActionCheckIfPhoneNumberIsOptedOutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCheckIfPhoneNumberIsOptedOutQueryKey>
  >({
    queryKey: getActionCheckIfPhoneNumberIsOptedOutQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CheckIfPhoneNumberIsOptedOut'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCheckIfPhoneNumberIsOptedOut<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCheckIfPhoneNumberIsOptedOutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCheckIfPhoneNumberIsOptedOutQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCheckIfPhoneNumberIsOptedOut<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCheckIfPhoneNumberIsOptedOutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCheckIfPhoneNumberIsOptedOutQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCheckIfPhoneNumberIsOptedOutMutationKey() {
  return [
    '#Action=CheckIfPhoneNumberIsOptedOut',
    '/#Action=CheckIfPhoneNumberIsOptedOut',
    'POST',
  ] as const
}

export function getPostActionCheckIfPhoneNumberIsOptedOutMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['post']>[0]
      options: Parameters<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCheckIfPhoneNumberIsOptedOutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CheckIfPhoneNumberIsOptedOut'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCheckIfPhoneNumberIsOptedOut<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['post']>[0]
          options: Parameters<(typeof client)['#Action=CheckIfPhoneNumberIsOptedOut']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCheckIfPhoneNumberIsOptedOutMutationOptions<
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

export function getActionConfirmSubscriptionQueryKey(
  options: Parameters<(typeof client)['#Action=ConfirmSubscription']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ConfirmSubscription', '/#Action=ConfirmSubscription', keyArgs] as const
}

export function getActionConfirmSubscriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ConfirmSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ConfirmSubscription']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ConfirmSubscription']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ConfirmSubscription']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionConfirmSubscriptionQueryKey>
  >({
    queryKey: getActionConfirmSubscriptionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ConfirmSubscription'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionConfirmSubscription<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ConfirmSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ConfirmSubscription']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ConfirmSubscription']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionConfirmSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ConfirmSubscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionConfirmSubscriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionConfirmSubscription<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ConfirmSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ConfirmSubscription']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ConfirmSubscription']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionConfirmSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ConfirmSubscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionConfirmSubscriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionConfirmSubscriptionMutationKey() {
  return ['#Action=ConfirmSubscription', '/#Action=ConfirmSubscription', 'POST'] as const
}

export function getPostActionConfirmSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ConfirmSubscription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ConfirmSubscription']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ConfirmSubscription']['post']>[0]
      options: Parameters<(typeof client)['#Action=ConfirmSubscription']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionConfirmSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ConfirmSubscription'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionConfirmSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ConfirmSubscription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ConfirmSubscription']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ConfirmSubscription']['post']>[0]
          options: Parameters<(typeof client)['#Action=ConfirmSubscription']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionConfirmSubscriptionMutationOptions<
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

export function getActionCreatePlatformApplicationQueryKey(
  options: Parameters<(typeof client)['#Action=CreatePlatformApplication']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreatePlatformApplication',
    '/#Action=CreatePlatformApplication',
    keyArgs,
  ] as const
}

export function getActionCreatePlatformApplicationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformApplication']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreatePlatformApplication']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreatePlatformApplication']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreatePlatformApplicationQueryKey>
  >({
    queryKey: getActionCreatePlatformApplicationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreatePlatformApplication'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreatePlatformApplication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformApplication']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreatePlatformApplication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreatePlatformApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreatePlatformApplication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreatePlatformApplicationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreatePlatformApplication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformApplication']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreatePlatformApplication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreatePlatformApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreatePlatformApplication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreatePlatformApplicationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreatePlatformApplicationMutationKey() {
  return [
    '#Action=CreatePlatformApplication',
    '/#Action=CreatePlatformApplication',
    'POST',
  ] as const
}

export function getPostActionCreatePlatformApplicationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformApplication']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreatePlatformApplication']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreatePlatformApplication']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreatePlatformApplication']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreatePlatformApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreatePlatformApplication'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreatePlatformApplication<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformApplication']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreatePlatformApplication']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreatePlatformApplication']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreatePlatformApplication']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreatePlatformApplicationMutationOptions<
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

export function getActionCreatePlatformEndpointQueryKey(
  options: Parameters<(typeof client)['#Action=CreatePlatformEndpoint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreatePlatformEndpoint', '/#Action=CreatePlatformEndpoint', keyArgs] as const
}

export function getActionCreatePlatformEndpointQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformEndpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformEndpoint']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreatePlatformEndpoint']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreatePlatformEndpoint']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreatePlatformEndpointQueryKey>
  >({
    queryKey: getActionCreatePlatformEndpointQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreatePlatformEndpoint'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreatePlatformEndpoint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformEndpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformEndpoint']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreatePlatformEndpoint']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreatePlatformEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreatePlatformEndpoint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreatePlatformEndpointQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreatePlatformEndpoint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformEndpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformEndpoint']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreatePlatformEndpoint']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreatePlatformEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreatePlatformEndpoint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreatePlatformEndpointQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreatePlatformEndpointMutationKey() {
  return ['#Action=CreatePlatformEndpoint', '/#Action=CreatePlatformEndpoint', 'POST'] as const
}

export function getPostActionCreatePlatformEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreatePlatformEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreatePlatformEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreatePlatformEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreatePlatformEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreatePlatformEndpoint'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreatePlatformEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreatePlatformEndpoint']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreatePlatformEndpoint']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreatePlatformEndpoint']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreatePlatformEndpointMutationOptions<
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

export function getActionCreateSMSSandboxPhoneNumberQueryKey(
  options: Parameters<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateSMSSandboxPhoneNumber',
    '/#Action=CreateSMSSandboxPhoneNumber',
    keyArgs,
  ] as const
}

export function getActionCreateSMSSandboxPhoneNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateSMSSandboxPhoneNumberQueryKey>
  >({
    queryKey: getActionCreateSMSSandboxPhoneNumberQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateSMSSandboxPhoneNumber'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateSMSSandboxPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateSMSSandboxPhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateSMSSandboxPhoneNumberQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateSMSSandboxPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateSMSSandboxPhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateSMSSandboxPhoneNumberQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateSMSSandboxPhoneNumberMutationKey() {
  return [
    '#Action=CreateSMSSandboxPhoneNumber',
    '/#Action=CreateSMSSandboxPhoneNumber',
    'POST',
  ] as const
}

export function getPostActionCreateSMSSandboxPhoneNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateSMSSandboxPhoneNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateSMSSandboxPhoneNumber'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateSMSSandboxPhoneNumber<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateSMSSandboxPhoneNumber']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateSMSSandboxPhoneNumberMutationOptions<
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

export function getActionCreateTopicQueryKey(
  options: Parameters<(typeof client)['#Action=CreateTopic']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateTopic', '/#Action=CreateTopic', keyArgs] as const
}

export function getActionCreateTopicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateTopic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTopic']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateTopic']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateTopic']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateTopicQueryKey>
  >({
    queryKey: getActionCreateTopicQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateTopic'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateTopic<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateTopic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTopic']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateTopic']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateTopicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateTopic']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateTopicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateTopic<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateTopic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTopic']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateTopic']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateTopicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateTopic']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateTopicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateTopicMutationKey() {
  return ['#Action=CreateTopic', '/#Action=CreateTopic', 'POST'] as const
}

export function getPostActionCreateTopicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateTopic']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateTopic']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateTopic']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateTopic'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateTopic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateTopic']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateTopic']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateTopic']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateTopicMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteEndpointQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteEndpoint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteEndpoint', '/#Action=DeleteEndpoint', keyArgs] as const
}

export function getActionDeleteEndpointQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpoint']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteEndpoint']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteEndpoint']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteEndpointQueryKey>
  >({
    queryKey: getActionDeleteEndpointQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteEndpoint'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteEndpoint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpoint']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteEndpoint']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteEndpoint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteEndpointQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteEndpoint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpoint']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteEndpoint']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteEndpoint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteEndpointQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteEndpointMutationKey() {
  return ['#Action=DeleteEndpoint', '/#Action=DeleteEndpoint', 'POST'] as const
}

export function getPostActionDeleteEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteEndpoint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteEndpoint']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteEndpoint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteEndpoint'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteEndpoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpoint']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteEndpoint']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteEndpoint']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteEndpoint']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteEndpointMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeletePlatformApplicationQueryKey(
  options: Parameters<(typeof client)['#Action=DeletePlatformApplication']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeletePlatformApplication',
    '/#Action=DeletePlatformApplication',
    keyArgs,
  ] as const
}

export function getActionDeletePlatformApplicationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformApplication']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeletePlatformApplication']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeletePlatformApplication']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeletePlatformApplicationQueryKey>
  >({
    queryKey: getActionDeletePlatformApplicationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeletePlatformApplication'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeletePlatformApplication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformApplication']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeletePlatformApplication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeletePlatformApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeletePlatformApplication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeletePlatformApplicationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeletePlatformApplication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformApplication']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeletePlatformApplication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeletePlatformApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeletePlatformApplication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeletePlatformApplicationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeletePlatformApplicationMutationKey() {
  return [
    '#Action=DeletePlatformApplication',
    '/#Action=DeletePlatformApplication',
    'POST',
  ] as const
}

export function getPostActionDeletePlatformApplicationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformApplication']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeletePlatformApplication']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeletePlatformApplication']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeletePlatformApplication']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeletePlatformApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeletePlatformApplication'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeletePlatformApplication<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformApplication']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeletePlatformApplication']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeletePlatformApplication']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeletePlatformApplication']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeletePlatformApplicationMutationOptions<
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

export function getActionDeleteSMSSandboxPhoneNumberQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteSMSSandboxPhoneNumber',
    '/#Action=DeleteSMSSandboxPhoneNumber',
    keyArgs,
  ] as const
}

export function getActionDeleteSMSSandboxPhoneNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteSMSSandboxPhoneNumberQueryKey>
  >({
    queryKey: getActionDeleteSMSSandboxPhoneNumberQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteSMSSandboxPhoneNumber'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteSMSSandboxPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteSMSSandboxPhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteSMSSandboxPhoneNumberQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteSMSSandboxPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteSMSSandboxPhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteSMSSandboxPhoneNumberQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteSMSSandboxPhoneNumberMutationKey() {
  return [
    '#Action=DeleteSMSSandboxPhoneNumber',
    '/#Action=DeleteSMSSandboxPhoneNumber',
    'POST',
  ] as const
}

export function getPostActionDeleteSMSSandboxPhoneNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteSMSSandboxPhoneNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteSMSSandboxPhoneNumber'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteSMSSandboxPhoneNumber<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteSMSSandboxPhoneNumber']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteSMSSandboxPhoneNumberMutationOptions<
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

export function getActionDeleteTopicQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteTopic']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteTopic', '/#Action=DeleteTopic', keyArgs] as const
}

export function getActionDeleteTopicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTopic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTopic']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteTopic']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTopic']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteTopicQueryKey>
  >({
    queryKey: getActionDeleteTopicQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteTopic'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteTopic<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTopic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTopic']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteTopic']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteTopicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteTopic']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteTopicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteTopic<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTopic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTopic']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteTopic']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteTopicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteTopic']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteTopicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteTopicMutationKey() {
  return ['#Action=DeleteTopic', '/#Action=DeleteTopic', 'POST'] as const
}

export function getPostActionDeleteTopicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTopic']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteTopic']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteTopic']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteTopic'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteTopic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteTopic']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteTopic']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteTopic']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteTopicMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetDataProtectionPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=GetDataProtectionPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetDataProtectionPolicy', '/#Action=GetDataProtectionPolicy', keyArgs] as const
}

export function getActionGetDataProtectionPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetDataProtectionPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetDataProtectionPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetDataProtectionPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetDataProtectionPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetDataProtectionPolicyQueryKey>
  >({
    queryKey: getActionGetDataProtectionPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetDataProtectionPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetDataProtectionPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetDataProtectionPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetDataProtectionPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetDataProtectionPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetDataProtectionPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetDataProtectionPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetDataProtectionPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetDataProtectionPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetDataProtectionPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetDataProtectionPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetDataProtectionPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetDataProtectionPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetDataProtectionPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetDataProtectionPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetDataProtectionPolicyMutationKey() {
  return ['#Action=GetDataProtectionPolicy', '/#Action=GetDataProtectionPolicy', 'POST'] as const
}

export function getPostActionGetDataProtectionPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetDataProtectionPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetDataProtectionPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetDataProtectionPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetDataProtectionPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetDataProtectionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetDataProtectionPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetDataProtectionPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetDataProtectionPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetDataProtectionPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetDataProtectionPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetDataProtectionPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetDataProtectionPolicyMutationOptions<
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

export function getActionGetEndpointAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=GetEndpointAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetEndpointAttributes', '/#Action=GetEndpointAttributes', keyArgs] as const
}

export function getActionGetEndpointAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetEndpointAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetEndpointAttributes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetEndpointAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetEndpointAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetEndpointAttributesQueryKey>
  >({
    queryKey: getActionGetEndpointAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetEndpointAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetEndpointAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetEndpointAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetEndpointAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetEndpointAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetEndpointAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetEndpointAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetEndpointAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetEndpointAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetEndpointAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetEndpointAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetEndpointAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetEndpointAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetEndpointAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetEndpointAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetEndpointAttributesMutationKey() {
  return ['#Action=GetEndpointAttributes', '/#Action=GetEndpointAttributes', 'POST'] as const
}

export function getPostActionGetEndpointAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetEndpointAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetEndpointAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetEndpointAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetEndpointAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetEndpointAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetEndpointAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetEndpointAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetEndpointAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetEndpointAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetEndpointAttributes']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetEndpointAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetEndpointAttributesMutationOptions<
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

export function getActionGetPlatformApplicationAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=GetPlatformApplicationAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetPlatformApplicationAttributes',
    '/#Action=GetPlatformApplicationAttributes',
    keyArgs,
  ] as const
}

export function getActionGetPlatformApplicationAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetPlatformApplicationAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetPlatformApplicationAttributes']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetPlatformApplicationAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetPlatformApplicationAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetPlatformApplicationAttributesQueryKey>
  >({
    queryKey: getActionGetPlatformApplicationAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetPlatformApplicationAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetPlatformApplicationAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetPlatformApplicationAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetPlatformApplicationAttributes']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetPlatformApplicationAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetPlatformApplicationAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetPlatformApplicationAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetPlatformApplicationAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetPlatformApplicationAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetPlatformApplicationAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetPlatformApplicationAttributes']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetPlatformApplicationAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetPlatformApplicationAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetPlatformApplicationAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetPlatformApplicationAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetPlatformApplicationAttributesMutationKey() {
  return [
    '#Action=GetPlatformApplicationAttributes',
    '/#Action=GetPlatformApplicationAttributes',
    'POST',
  ] as const
}

export function getPostActionGetPlatformApplicationAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetPlatformApplicationAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetPlatformApplicationAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetPlatformApplicationAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetPlatformApplicationAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetPlatformApplicationAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetPlatformApplicationAttributes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetPlatformApplicationAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetPlatformApplicationAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetPlatformApplicationAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetPlatformApplicationAttributes']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=GetPlatformApplicationAttributes']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetPlatformApplicationAttributesMutationOptions<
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

export function getActionGetSMSAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=GetSMSAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetSMSAttributes', '/#Action=GetSMSAttributes', keyArgs] as const
}

export function getActionGetSMSAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSAttributes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetSMSAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSMSAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetSMSAttributesQueryKey>
  >({
    queryKey: getActionGetSMSAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetSMSAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetSMSAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSMSAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSMSAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSMSAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetSMSAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetSMSAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSMSAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSMSAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSMSAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetSMSAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetSMSAttributesMutationKey() {
  return ['#Action=GetSMSAttributes', '/#Action=GetSMSAttributes', 'POST'] as const
}

export function getPostActionGetSMSAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSMSAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetSMSAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetSMSAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetSMSAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetSMSAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetSMSAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSMSAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetSMSAttributes']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetSMSAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetSMSAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetSMSSandboxAccountStatusQueryKey(
  options: Parameters<(typeof client)['#Action=GetSMSSandboxAccountStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetSMSSandboxAccountStatus',
    '/#Action=GetSMSSandboxAccountStatus',
    keyArgs,
  ] as const
}

export function getActionGetSMSSandboxAccountStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSSandboxAccountStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSSandboxAccountStatus']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetSMSSandboxAccountStatus']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSMSSandboxAccountStatus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetSMSSandboxAccountStatusQueryKey>
  >({
    queryKey: getActionGetSMSSandboxAccountStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetSMSSandboxAccountStatus'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetSMSSandboxAccountStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSSandboxAccountStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSSandboxAccountStatus']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSMSSandboxAccountStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSMSSandboxAccountStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSMSSandboxAccountStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetSMSSandboxAccountStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetSMSSandboxAccountStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSSandboxAccountStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSSandboxAccountStatus']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSMSSandboxAccountStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSMSSandboxAccountStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSMSSandboxAccountStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetSMSSandboxAccountStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetSMSSandboxAccountStatusMutationKey() {
  return [
    '#Action=GetSMSSandboxAccountStatus',
    '/#Action=GetSMSSandboxAccountStatus',
    'POST',
  ] as const
}

export function getPostActionGetSMSSandboxAccountStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSSandboxAccountStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSMSSandboxAccountStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetSMSSandboxAccountStatus']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetSMSSandboxAccountStatus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetSMSSandboxAccountStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetSMSSandboxAccountStatus'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetSMSSandboxAccountStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSMSSandboxAccountStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSMSSandboxAccountStatus']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetSMSSandboxAccountStatus']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetSMSSandboxAccountStatus']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetSMSSandboxAccountStatusMutationOptions<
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

export function getActionGetSubscriptionAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=GetSubscriptionAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetSubscriptionAttributes',
    '/#Action=GetSubscriptionAttributes',
    keyArgs,
  ] as const
}

export function getActionGetSubscriptionAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSubscriptionAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSubscriptionAttributes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetSubscriptionAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSubscriptionAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetSubscriptionAttributesQueryKey>
  >({
    queryKey: getActionGetSubscriptionAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetSubscriptionAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetSubscriptionAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSubscriptionAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSubscriptionAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSubscriptionAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSubscriptionAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSubscriptionAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetSubscriptionAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetSubscriptionAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSubscriptionAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSubscriptionAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSubscriptionAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSubscriptionAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSubscriptionAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetSubscriptionAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetSubscriptionAttributesMutationKey() {
  return [
    '#Action=GetSubscriptionAttributes',
    '/#Action=GetSubscriptionAttributes',
    'POST',
  ] as const
}

export function getPostActionGetSubscriptionAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSubscriptionAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSubscriptionAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetSubscriptionAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetSubscriptionAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetSubscriptionAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetSubscriptionAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetSubscriptionAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSubscriptionAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSubscriptionAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetSubscriptionAttributes']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetSubscriptionAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetSubscriptionAttributesMutationOptions<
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

export function getActionGetTopicAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=GetTopicAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetTopicAttributes', '/#Action=GetTopicAttributes', keyArgs] as const
}

export function getActionGetTopicAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetTopicAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTopicAttributes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetTopicAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetTopicAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetTopicAttributesQueryKey>
  >({
    queryKey: getActionGetTopicAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetTopicAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetTopicAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetTopicAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTopicAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetTopicAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetTopicAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetTopicAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetTopicAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetTopicAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetTopicAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTopicAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetTopicAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetTopicAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetTopicAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetTopicAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetTopicAttributesMutationKey() {
  return ['#Action=GetTopicAttributes', '/#Action=GetTopicAttributes', 'POST'] as const
}

export function getPostActionGetTopicAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTopicAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetTopicAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetTopicAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetTopicAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetTopicAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetTopicAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetTopicAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTopicAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetTopicAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetTopicAttributes']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetTopicAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetTopicAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListEndpointsByPlatformApplicationQueryKey(
  options: Parameters<(typeof client)['#Action=ListEndpointsByPlatformApplication']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListEndpointsByPlatformApplication',
    '/#Action=ListEndpointsByPlatformApplication',
    keyArgs,
  ] as const
}

export function getActionListEndpointsByPlatformApplicationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListEndpointsByPlatformApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListEndpointsByPlatformApplication']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListEndpointsByPlatformApplication']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListEndpointsByPlatformApplication']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListEndpointsByPlatformApplicationQueryKey>
  >({
    queryKey: getActionListEndpointsByPlatformApplicationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListEndpointsByPlatformApplication'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListEndpointsByPlatformApplication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListEndpointsByPlatformApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListEndpointsByPlatformApplication']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListEndpointsByPlatformApplication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListEndpointsByPlatformApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListEndpointsByPlatformApplication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListEndpointsByPlatformApplicationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListEndpointsByPlatformApplication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListEndpointsByPlatformApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListEndpointsByPlatformApplication']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListEndpointsByPlatformApplication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListEndpointsByPlatformApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListEndpointsByPlatformApplication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListEndpointsByPlatformApplicationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListEndpointsByPlatformApplicationMutationKey() {
  return [
    '#Action=ListEndpointsByPlatformApplication',
    '/#Action=ListEndpointsByPlatformApplication',
    'POST',
  ] as const
}

export function getPostActionListEndpointsByPlatformApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListEndpointsByPlatformApplication']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListEndpointsByPlatformApplication']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListEndpointsByPlatformApplication']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListEndpointsByPlatformApplication']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListEndpointsByPlatformApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListEndpointsByPlatformApplication'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListEndpointsByPlatformApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListEndpointsByPlatformApplication']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=ListEndpointsByPlatformApplication']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListEndpointsByPlatformApplication']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=ListEndpointsByPlatformApplication']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListEndpointsByPlatformApplicationMutationOptions<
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

export function getActionListOriginationNumbersQueryKey(
  options: Parameters<(typeof client)['#Action=ListOriginationNumbers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListOriginationNumbers', '/#Action=ListOriginationNumbers', keyArgs] as const
}

export function getActionListOriginationNumbersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListOriginationNumbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListOriginationNumbers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListOriginationNumbers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListOriginationNumbers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListOriginationNumbersQueryKey>
  >({
    queryKey: getActionListOriginationNumbersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListOriginationNumbers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListOriginationNumbers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListOriginationNumbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListOriginationNumbers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListOriginationNumbers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListOriginationNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListOriginationNumbers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListOriginationNumbersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListOriginationNumbers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListOriginationNumbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListOriginationNumbers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListOriginationNumbers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListOriginationNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListOriginationNumbers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListOriginationNumbersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListOriginationNumbersMutationKey() {
  return ['#Action=ListOriginationNumbers', '/#Action=ListOriginationNumbers', 'POST'] as const
}

export function getPostActionListOriginationNumbersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListOriginationNumbers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListOriginationNumbers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListOriginationNumbers']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListOriginationNumbers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListOriginationNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListOriginationNumbers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListOriginationNumbers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListOriginationNumbers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListOriginationNumbers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListOriginationNumbers']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListOriginationNumbers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListOriginationNumbersMutationOptions<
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

export function getActionListPhoneNumbersOptedOutQueryKey(
  options: Parameters<(typeof client)['#Action=ListPhoneNumbersOptedOut']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListPhoneNumbersOptedOut', '/#Action=ListPhoneNumbersOptedOut', keyArgs] as const
}

export function getActionListPhoneNumbersOptedOutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPhoneNumbersOptedOut']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPhoneNumbersOptedOut']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListPhoneNumbersOptedOut']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPhoneNumbersOptedOut']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListPhoneNumbersOptedOutQueryKey>
  >({
    queryKey: getActionListPhoneNumbersOptedOutQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListPhoneNumbersOptedOut'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListPhoneNumbersOptedOut<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPhoneNumbersOptedOut']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPhoneNumbersOptedOut']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPhoneNumbersOptedOut']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPhoneNumbersOptedOutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPhoneNumbersOptedOut']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListPhoneNumbersOptedOutQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListPhoneNumbersOptedOut<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPhoneNumbersOptedOut']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPhoneNumbersOptedOut']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPhoneNumbersOptedOut']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPhoneNumbersOptedOutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPhoneNumbersOptedOut']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListPhoneNumbersOptedOutQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListPhoneNumbersOptedOutMutationKey() {
  return ['#Action=ListPhoneNumbersOptedOut', '/#Action=ListPhoneNumbersOptedOut', 'POST'] as const
}

export function getPostActionListPhoneNumbersOptedOutMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPhoneNumbersOptedOut']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPhoneNumbersOptedOut']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListPhoneNumbersOptedOut']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListPhoneNumbersOptedOut']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListPhoneNumbersOptedOutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListPhoneNumbersOptedOut'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListPhoneNumbersOptedOut<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPhoneNumbersOptedOut']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPhoneNumbersOptedOut']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListPhoneNumbersOptedOut']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListPhoneNumbersOptedOut']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListPhoneNumbersOptedOutMutationOptions<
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

export function getActionListPlatformApplicationsQueryKey(
  options: Parameters<(typeof client)['#Action=ListPlatformApplications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListPlatformApplications', '/#Action=ListPlatformApplications', keyArgs] as const
}

export function getActionListPlatformApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformApplications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformApplications']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListPlatformApplications']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPlatformApplications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListPlatformApplicationsQueryKey>
  >({
    queryKey: getActionListPlatformApplicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListPlatformApplications'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListPlatformApplications<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformApplications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformApplications']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPlatformApplications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPlatformApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPlatformApplications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListPlatformApplicationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListPlatformApplications<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformApplications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformApplications']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPlatformApplications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPlatformApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPlatformApplications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListPlatformApplicationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListPlatformApplicationsMutationKey() {
  return ['#Action=ListPlatformApplications', '/#Action=ListPlatformApplications', 'POST'] as const
}

export function getPostActionListPlatformApplicationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformApplications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPlatformApplications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListPlatformApplications']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListPlatformApplications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListPlatformApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListPlatformApplications'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListPlatformApplications<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformApplications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPlatformApplications']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListPlatformApplications']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListPlatformApplications']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListPlatformApplicationsMutationOptions<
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

export function getActionListSMSSandboxPhoneNumbersQueryKey(
  options: Parameters<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListSMSSandboxPhoneNumbers',
    '/#Action=ListSMSSandboxPhoneNumbers',
    keyArgs,
  ] as const
}

export function getActionListSMSSandboxPhoneNumbersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListSMSSandboxPhoneNumbersQueryKey>
  >({
    queryKey: getActionListSMSSandboxPhoneNumbersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListSMSSandboxPhoneNumbers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListSMSSandboxPhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListSMSSandboxPhoneNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListSMSSandboxPhoneNumbersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListSMSSandboxPhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListSMSSandboxPhoneNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListSMSSandboxPhoneNumbersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListSMSSandboxPhoneNumbersMutationKey() {
  return [
    '#Action=ListSMSSandboxPhoneNumbers',
    '/#Action=ListSMSSandboxPhoneNumbers',
    'POST',
  ] as const
}

export function getPostActionListSMSSandboxPhoneNumbersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListSMSSandboxPhoneNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListSMSSandboxPhoneNumbers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListSMSSandboxPhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListSMSSandboxPhoneNumbers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListSMSSandboxPhoneNumbersMutationOptions<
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

export function getActionListSubscriptionsQueryKey(
  options: Parameters<(typeof client)['#Action=ListSubscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListSubscriptions', '/#Action=ListSubscriptions', keyArgs] as const
}

export function getActionListSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListSubscriptions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListSubscriptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListSubscriptionsQueryKey>
  >({
    queryKey: getActionListSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListSubscriptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListSubscriptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSubscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSubscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListSubscriptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSubscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSubscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListSubscriptionsMutationKey() {
  return ['#Action=ListSubscriptions', '/#Action=ListSubscriptions', 'POST'] as const
}

export function getPostActionListSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListSubscriptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListSubscriptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListSubscriptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListSubscriptions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSubscriptions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListSubscriptions']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListSubscriptions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListSubscriptionsByTopicQueryKey(
  options: Parameters<(typeof client)['#Action=ListSubscriptionsByTopic']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListSubscriptionsByTopic', '/#Action=ListSubscriptionsByTopic', keyArgs] as const
}

export function getActionListSubscriptionsByTopicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptionsByTopic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptionsByTopic']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListSubscriptionsByTopic']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListSubscriptionsByTopic']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListSubscriptionsByTopicQueryKey>
  >({
    queryKey: getActionListSubscriptionsByTopicQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListSubscriptionsByTopic'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListSubscriptionsByTopic<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptionsByTopic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptionsByTopic']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSubscriptionsByTopic']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListSubscriptionsByTopicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSubscriptionsByTopic']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListSubscriptionsByTopicQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListSubscriptionsByTopic<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptionsByTopic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptionsByTopic']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSubscriptionsByTopic']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListSubscriptionsByTopicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListSubscriptionsByTopic']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListSubscriptionsByTopicQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListSubscriptionsByTopicMutationKey() {
  return ['#Action=ListSubscriptionsByTopic', '/#Action=ListSubscriptionsByTopic', 'POST'] as const
}

export function getPostActionListSubscriptionsByTopicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptionsByTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListSubscriptionsByTopic']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListSubscriptionsByTopic']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListSubscriptionsByTopic']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListSubscriptionsByTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListSubscriptionsByTopic'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListSubscriptionsByTopic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListSubscriptionsByTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListSubscriptionsByTopic']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListSubscriptionsByTopic']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListSubscriptionsByTopic']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListSubscriptionsByTopicMutationOptions<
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

export function getActionListTagsForResourceQueryKey(
  options: Parameters<(typeof client)['#Action=ListTagsForResource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListTagsForResource', '/#Action=ListTagsForResource', keyArgs] as const
}

export function getActionListTagsForResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListTagsForResource']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListTagsForResourceQueryKey>
  >({
    queryKey: getActionListTagsForResourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListTagsForResource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListTagsForResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListTagsForResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTagsForResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListTagsForResourceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListTagsForResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListTagsForResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTagsForResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListTagsForResourceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListTagsForResourceMutationKey() {
  return ['#Action=ListTagsForResource', '/#Action=ListTagsForResource', 'POST'] as const
}

export function getPostActionListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListTagsForResource']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListTagsForResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListTagsForResource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListTagsForResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListTagsForResource']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListTagsForResource']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListTagsForResourceMutationOptions<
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

export function getActionListTopicsQueryKey(
  options: Parameters<(typeof client)['#Action=ListTopics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListTopics', '/#Action=ListTopics', keyArgs] as const
}

export function getActionListTopicsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTopics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTopics']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListTopics']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTopics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListTopicsQueryKey>
  >({
    queryKey: getActionListTopicsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListTopics'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListTopics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTopics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTopics']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTopics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTopics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListTopicsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListTopics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTopics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTopics']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTopics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTopics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListTopicsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListTopicsMutationKey() {
  return ['#Action=ListTopics', '/#Action=ListTopics', 'POST'] as const
}

export function getPostActionListTopicsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTopics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTopics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListTopics']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListTopics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListTopicsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListTopics'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListTopics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTopics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTopics']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListTopics']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListTopics']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListTopicsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionOptInPhoneNumberQueryKey(
  options: Parameters<(typeof client)['#Action=OptInPhoneNumber']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=OptInPhoneNumber', '/#Action=OptInPhoneNumber', keyArgs] as const
}

export function getActionOptInPhoneNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=OptInPhoneNumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=OptInPhoneNumber']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=OptInPhoneNumber']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=OptInPhoneNumber']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionOptInPhoneNumberQueryKey>
  >({
    queryKey: getActionOptInPhoneNumberQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=OptInPhoneNumber'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionOptInPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=OptInPhoneNumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=OptInPhoneNumber']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=OptInPhoneNumber']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOptInPhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=OptInPhoneNumber']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionOptInPhoneNumberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionOptInPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=OptInPhoneNumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=OptInPhoneNumber']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=OptInPhoneNumber']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOptInPhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=OptInPhoneNumber']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionOptInPhoneNumberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionOptInPhoneNumberMutationKey() {
  return ['#Action=OptInPhoneNumber', '/#Action=OptInPhoneNumber', 'POST'] as const
}

export function getPostActionOptInPhoneNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=OptInPhoneNumber']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=OptInPhoneNumber']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=OptInPhoneNumber']['post']>[0]
      options: Parameters<(typeof client)['#Action=OptInPhoneNumber']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionOptInPhoneNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=OptInPhoneNumber'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionOptInPhoneNumber<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=OptInPhoneNumber']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=OptInPhoneNumber']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=OptInPhoneNumber']['post']>[0]
          options: Parameters<(typeof client)['#Action=OptInPhoneNumber']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionOptInPhoneNumberMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionPublishQueryKey(
  options: Parameters<(typeof client)['#Action=Publish']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=Publish', '/#Action=Publish', keyArgs] as const
}

export function getActionPublishQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=Publish']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=Publish']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=Publish']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=Publish']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPublishQueryKey>
  >({
    queryKey: getActionPublishQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=Publish'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionPublish<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=Publish']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=Publish']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=Publish']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPublishQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=Publish']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionPublishQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionPublish<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=Publish']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=Publish']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=Publish']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPublishQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=Publish']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionPublishQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionPublishMutationKey() {
  return ['#Action=Publish', '/#Action=Publish', 'POST'] as const
}

export function getPostActionPublishMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=Publish']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=Publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=Publish']['post']>[0]
      options: Parameters<(typeof client)['#Action=Publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=Publish'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPublish<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=Publish']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=Publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=Publish']['post']>[0]
          options: Parameters<(typeof client)['#Action=Publish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionPublishMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionPublishBatchQueryKey(
  options: Parameters<(typeof client)['#Action=PublishBatch']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PublishBatch', '/#Action=PublishBatch', keyArgs] as const
}

export function getActionPublishBatchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PublishBatch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PublishBatch']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PublishBatch']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PublishBatch']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPublishBatchQueryKey>
  >({
    queryKey: getActionPublishBatchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PublishBatch'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionPublishBatch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PublishBatch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PublishBatch']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PublishBatch']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPublishBatchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PublishBatch']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionPublishBatchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionPublishBatch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PublishBatch']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PublishBatch']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PublishBatch']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPublishBatchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PublishBatch']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionPublishBatchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionPublishBatchMutationKey() {
  return ['#Action=PublishBatch', '/#Action=PublishBatch', 'POST'] as const
}

export function getPostActionPublishBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PublishBatch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PublishBatch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PublishBatch']['post']>[0]
      options: Parameters<(typeof client)['#Action=PublishBatch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPublishBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PublishBatch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPublishBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PublishBatch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PublishBatch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=PublishBatch']['post']>[0]
          options: Parameters<(typeof client)['#Action=PublishBatch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionPublishBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionPutDataProtectionPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=PutDataProtectionPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutDataProtectionPolicy', '/#Action=PutDataProtectionPolicy', keyArgs] as const
}

export function getActionPutDataProtectionPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutDataProtectionPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutDataProtectionPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutDataProtectionPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutDataProtectionPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutDataProtectionPolicyQueryKey>
  >({
    queryKey: getActionPutDataProtectionPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutDataProtectionPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionPutDataProtectionPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutDataProtectionPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutDataProtectionPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutDataProtectionPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutDataProtectionPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutDataProtectionPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionPutDataProtectionPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionPutDataProtectionPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutDataProtectionPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutDataProtectionPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutDataProtectionPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutDataProtectionPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutDataProtectionPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionPutDataProtectionPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionPutDataProtectionPolicyMutationKey() {
  return ['#Action=PutDataProtectionPolicy', '/#Action=PutDataProtectionPolicy', 'POST'] as const
}

export function getPostActionPutDataProtectionPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutDataProtectionPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutDataProtectionPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutDataProtectionPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutDataProtectionPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutDataProtectionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutDataProtectionPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPutDataProtectionPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutDataProtectionPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutDataProtectionPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=PutDataProtectionPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=PutDataProtectionPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionPutDataProtectionPolicyMutationOptions<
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

export function getActionRemovePermissionQueryKey(
  options: Parameters<(typeof client)['#Action=RemovePermission']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RemovePermission', '/#Action=RemovePermission', keyArgs] as const
}

export function getActionRemovePermissionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RemovePermission']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRemovePermissionQueryKey>
  >({
    queryKey: getActionRemovePermissionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RemovePermission'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRemovePermission<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRemovePermissionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemovePermission']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionRemovePermissionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionRemovePermission<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRemovePermissionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemovePermission']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionRemovePermissionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionRemovePermissionMutationKey() {
  return ['#Action=RemovePermission', '/#Action=RemovePermission', 'POST'] as const
}

export function getPostActionRemovePermissionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RemovePermission']['post']>[0]
      options: Parameters<(typeof client)['#Action=RemovePermission']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRemovePermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RemovePermission'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRemovePermission<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RemovePermission']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RemovePermission']['post']>[0]
          options: Parameters<(typeof client)['#Action=RemovePermission']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRemovePermissionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionSetEndpointAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=SetEndpointAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetEndpointAttributes', '/#Action=SetEndpointAttributes', keyArgs] as const
}

export function getActionSetEndpointAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetEndpointAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetEndpointAttributes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetEndpointAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetEndpointAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetEndpointAttributesQueryKey>
  >({
    queryKey: getActionSetEndpointAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetEndpointAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetEndpointAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetEndpointAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetEndpointAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetEndpointAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetEndpointAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetEndpointAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetEndpointAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetEndpointAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetEndpointAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetEndpointAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetEndpointAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetEndpointAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetEndpointAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetEndpointAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSetEndpointAttributesMutationKey() {
  return ['#Action=SetEndpointAttributes', '/#Action=SetEndpointAttributes', 'POST'] as const
}

export function getPostActionSetEndpointAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetEndpointAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetEndpointAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetEndpointAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetEndpointAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetEndpointAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetEndpointAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetEndpointAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetEndpointAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetEndpointAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetEndpointAttributes']['post']>[0]
          options: Parameters<(typeof client)['#Action=SetEndpointAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetEndpointAttributesMutationOptions<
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

export function getActionSetPlatformApplicationAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=SetPlatformApplicationAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetPlatformApplicationAttributes',
    '/#Action=SetPlatformApplicationAttributes',
    keyArgs,
  ] as const
}

export function getActionSetPlatformApplicationAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetPlatformApplicationAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetPlatformApplicationAttributes']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetPlatformApplicationAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetPlatformApplicationAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetPlatformApplicationAttributesQueryKey>
  >({
    queryKey: getActionSetPlatformApplicationAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetPlatformApplicationAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetPlatformApplicationAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetPlatformApplicationAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetPlatformApplicationAttributes']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetPlatformApplicationAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetPlatformApplicationAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetPlatformApplicationAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetPlatformApplicationAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetPlatformApplicationAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetPlatformApplicationAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetPlatformApplicationAttributes']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetPlatformApplicationAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetPlatformApplicationAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetPlatformApplicationAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetPlatformApplicationAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSetPlatformApplicationAttributesMutationKey() {
  return [
    '#Action=SetPlatformApplicationAttributes',
    '/#Action=SetPlatformApplicationAttributes',
    'POST',
  ] as const
}

export function getPostActionSetPlatformApplicationAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetPlatformApplicationAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetPlatformApplicationAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetPlatformApplicationAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetPlatformApplicationAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetPlatformApplicationAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetPlatformApplicationAttributes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetPlatformApplicationAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetPlatformApplicationAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetPlatformApplicationAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetPlatformApplicationAttributes']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=SetPlatformApplicationAttributes']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetPlatformApplicationAttributesMutationOptions<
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

export function getActionSetSMSAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=SetSMSAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetSMSAttributes', '/#Action=SetSMSAttributes', keyArgs] as const
}

export function getActionSetSMSAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetSMSAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSMSAttributes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetSMSAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetSMSAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetSMSAttributesQueryKey>
  >({
    queryKey: getActionSetSMSAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetSMSAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetSMSAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetSMSAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSMSAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetSMSAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetSMSAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetSMSAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionSetSMSAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionSetSMSAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetSMSAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSMSAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetSMSAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetSMSAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetSMSAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionSetSMSAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionSetSMSAttributesMutationKey() {
  return ['#Action=SetSMSAttributes', '/#Action=SetSMSAttributes', 'POST'] as const
}

export function getPostActionSetSMSAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSMSAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetSMSAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetSMSAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetSMSAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetSMSAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetSMSAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetSMSAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSMSAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetSMSAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetSMSAttributes']['post']>[0]
          options: Parameters<(typeof client)['#Action=SetSMSAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetSMSAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionSetSubscriptionAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=SetSubscriptionAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetSubscriptionAttributes',
    '/#Action=SetSubscriptionAttributes',
    keyArgs,
  ] as const
}

export function getActionSetSubscriptionAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetSubscriptionAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSubscriptionAttributes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetSubscriptionAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetSubscriptionAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetSubscriptionAttributesQueryKey>
  >({
    queryKey: getActionSetSubscriptionAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetSubscriptionAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetSubscriptionAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetSubscriptionAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSubscriptionAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetSubscriptionAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetSubscriptionAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetSubscriptionAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetSubscriptionAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetSubscriptionAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetSubscriptionAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSubscriptionAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetSubscriptionAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetSubscriptionAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetSubscriptionAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetSubscriptionAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSetSubscriptionAttributesMutationKey() {
  return [
    '#Action=SetSubscriptionAttributes',
    '/#Action=SetSubscriptionAttributes',
    'POST',
  ] as const
}

export function getPostActionSetSubscriptionAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSubscriptionAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetSubscriptionAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetSubscriptionAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetSubscriptionAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetSubscriptionAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetSubscriptionAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetSubscriptionAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSubscriptionAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetSubscriptionAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetSubscriptionAttributes']['post']>[0]
          options: Parameters<(typeof client)['#Action=SetSubscriptionAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetSubscriptionAttributesMutationOptions<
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

export function getActionSetTopicAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=SetTopicAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetTopicAttributes', '/#Action=SetTopicAttributes', keyArgs] as const
}

export function getActionSetTopicAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetTopicAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTopicAttributes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetTopicAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetTopicAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetTopicAttributesQueryKey>
  >({
    queryKey: getActionSetTopicAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetTopicAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetTopicAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetTopicAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTopicAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetTopicAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetTopicAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetTopicAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionSetTopicAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionSetTopicAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetTopicAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTopicAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetTopicAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetTopicAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetTopicAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionSetTopicAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionSetTopicAttributesMutationKey() {
  return ['#Action=SetTopicAttributes', '/#Action=SetTopicAttributes', 'POST'] as const
}

export function getPostActionSetTopicAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTopicAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetTopicAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetTopicAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetTopicAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetTopicAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetTopicAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetTopicAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetTopicAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetTopicAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetTopicAttributes']['post']>[0]
          options: Parameters<(typeof client)['#Action=SetTopicAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetTopicAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionSubscribeQueryKey(
  options: Parameters<(typeof client)['#Action=Subscribe']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=Subscribe', '/#Action=Subscribe', keyArgs] as const
}

export function getActionSubscribeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=Subscribe']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=Subscribe']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=Subscribe']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=Subscribe']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSubscribeQueryKey>
  >({
    queryKey: getActionSubscribeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=Subscribe'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSubscribe<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=Subscribe']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=Subscribe']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=Subscribe']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSubscribeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=Subscribe']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionSubscribeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionSubscribe<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=Subscribe']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=Subscribe']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=Subscribe']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSubscribeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=Subscribe']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionSubscribeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionSubscribeMutationKey() {
  return ['#Action=Subscribe', '/#Action=Subscribe', 'POST'] as const
}

export function getPostActionSubscribeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=Subscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=Subscribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=Subscribe']['post']>[0]
      options: Parameters<(typeof client)['#Action=Subscribe']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=Subscribe'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSubscribe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=Subscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=Subscribe']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=Subscribe']['post']>[0]
          options: Parameters<(typeof client)['#Action=Subscribe']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSubscribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionTagResourceQueryKey(
  options: Parameters<(typeof client)['#Action=TagResource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=TagResource', '/#Action=TagResource', keyArgs] as const
}

export function getActionTagResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagResource']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=TagResource']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagResource']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionTagResourceQueryKey>
  >({
    queryKey: getActionTagResourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=TagResource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionTagResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagResource']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionTagResourceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionTagResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TagResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagResource']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TagResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionTagResourceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionTagResourceMutationKey() {
  return ['#Action=TagResource', '/#Action=TagResource', 'POST'] as const
}

export function getPostActionTagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TagResource']['post']>[0]
      options: Parameters<(typeof client)['#Action=TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TagResource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TagResource']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=TagResource']['post']>[0]
          options: Parameters<(typeof client)['#Action=TagResource']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionTagResourceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUnsubscribeQueryKey(
  options: Parameters<(typeof client)['#Action=Unsubscribe']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=Unsubscribe', '/#Action=Unsubscribe', keyArgs] as const
}

export function getActionUnsubscribeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=Unsubscribe']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=Unsubscribe']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=Unsubscribe']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=Unsubscribe']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUnsubscribeQueryKey>
  >({
    queryKey: getActionUnsubscribeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=Unsubscribe'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUnsubscribe<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=Unsubscribe']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=Unsubscribe']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=Unsubscribe']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUnsubscribeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=Unsubscribe']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUnsubscribeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUnsubscribe<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=Unsubscribe']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=Unsubscribe']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=Unsubscribe']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUnsubscribeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=Unsubscribe']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUnsubscribeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUnsubscribeMutationKey() {
  return ['#Action=Unsubscribe', '/#Action=Unsubscribe', 'POST'] as const
}

export function getPostActionUnsubscribeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=Unsubscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=Unsubscribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=Unsubscribe']['post']>[0]
      options: Parameters<(typeof client)['#Action=Unsubscribe']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUnsubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=Unsubscribe'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUnsubscribe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=Unsubscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=Unsubscribe']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=Unsubscribe']['post']>[0]
          options: Parameters<(typeof client)['#Action=Unsubscribe']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUnsubscribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUntagResourceQueryKey(
  options: Parameters<(typeof client)['#Action=UntagResource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UntagResource', '/#Action=UntagResource', keyArgs] as const
}

export function getActionUntagResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagResource']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UntagResource']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagResource']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUntagResourceQueryKey>
  >({
    queryKey: getActionUntagResourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UntagResource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUntagResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagResource']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUntagResourceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUntagResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UntagResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagResource']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUntagResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UntagResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUntagResourceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUntagResourceMutationKey() {
  return ['#Action=UntagResource', '/#Action=UntagResource', 'POST'] as const
}

export function getPostActionUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#Action=UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UntagResource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UntagResource']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UntagResource']['post']>[0]
          options: Parameters<(typeof client)['#Action=UntagResource']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUntagResourceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionVerifySMSSandboxPhoneNumberQueryKey(
  options: Parameters<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=VerifySMSSandboxPhoneNumber',
    '/#Action=VerifySMSSandboxPhoneNumber',
    keyArgs,
  ] as const
}

export function getActionVerifySMSSandboxPhoneNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionVerifySMSSandboxPhoneNumberQueryKey>
  >({
    queryKey: getActionVerifySMSSandboxPhoneNumberQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=VerifySMSSandboxPhoneNumber'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionVerifySMSSandboxPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionVerifySMSSandboxPhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionVerifySMSSandboxPhoneNumberQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionVerifySMSSandboxPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionVerifySMSSandboxPhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionVerifySMSSandboxPhoneNumberQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionVerifySMSSandboxPhoneNumberMutationKey() {
  return [
    '#Action=VerifySMSSandboxPhoneNumber',
    '/#Action=VerifySMSSandboxPhoneNumber',
    'POST',
  ] as const
}

export function getPostActionVerifySMSSandboxPhoneNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['post']>[0]
      options: Parameters<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionVerifySMSSandboxPhoneNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=VerifySMSSandboxPhoneNumber'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionVerifySMSSandboxPhoneNumber<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['post']>[0]
          options: Parameters<(typeof client)['#Action=VerifySMSSandboxPhoneNumber']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionVerifySMSSandboxPhoneNumberMutationOptions<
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
