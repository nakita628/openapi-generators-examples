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

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAppInstanceUsersKey() {
  return ['app-instance-users'] as const
}

export function getAppInstanceUsersAppInstanceArnKey() {
  return ['app-instance-users#app-instance-arn'] as const
}

export function getAppInstancesKey() {
  return ['app-instances'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getChannelsAppInstanceArnKey() {
  return ['channels#app-instance-arn'] as const
}

export function getChannelsScopeAppInstanceUserMembershipsKey() {
  return ['channels#scope=app-instance-user-memberships'] as const
}

export function getChannelsScopeAppInstanceUserModeratedChannelsKey() {
  return ['channels#scope=app-instance-user-moderated-channels'] as const
}

export function getEmergencyCallingKey() {
  return ['emergency-calling'] as const
}

export function getEndpointsKey() {
  return ['endpoints'] as const
}

export function getMediaCapturePipelinesKey() {
  return ['media-capture-pipelines'] as const
}

export function getMeetingsKey() {
  return ['meetings'] as const
}

export function getMeetingsOperationCreateAttendeesKey() {
  return ['meetings#operation=create-attendees'] as const
}

export function getPhoneNumberCountriesProductTypeKey() {
  return ['phone-number-countries#product-type'] as const
}

export function getPhoneNumberOrdersKey() {
  return ['phone-number-orders'] as const
}

export function getPhoneNumbersKey() {
  return ['phone-numbers'] as const
}

export function getPhoneNumbersOperationBatchDeleteKey() {
  return ['phone-numbers#operation=batch-delete'] as const
}

export function getPhoneNumbersOperationBatchUpdateKey() {
  return ['phone-numbers#operation=batch-update'] as const
}

export function getSearchTypePhoneNumbersKey() {
  return ['search#type=phone-numbers'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getSipMediaApplicationsKey() {
  return ['sip-media-applications'] as const
}

export function getSipRulesKey() {
  return ['sip-rules'] as const
}

export function getTagsArnKey() {
  return ['tags#arn'] as const
}

export function getTagsOperationTagResourceKey() {
  return ['tags#operation=tag-resource'] as const
}

export function getTagsOperationUntagResourceKey() {
  return ['tags#operation=untag-resource'] as const
}

export function getVoiceConnectorGroupsKey() {
  return ['voice-connector-groups'] as const
}

export function getVoiceConnectorsKey() {
  return ['voice-connectors'] as const
}

export function getPostMeetingsMeetingIdAttendeesOperationBatchCreateMutationKey() {
  return ['meetings', '/meetings/{meetingId}/attendees#operation=batch-create', 'POST'] as const
}

export function getPostMeetingsMeetingIdAttendeesOperationBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.meetings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeetingsMeetingIdAttendeesOperationBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(params)
        ['attendees#operation=batch-create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeetingsMeetingIdAttendeesOperationBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']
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
  const mutationDefaults = getPostMeetingsMeetingIdAttendeesOperationBatchCreateMutationOptions<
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

export function getPostChannelsChannelArnMembershipsOperationBatchCreateMutationKey() {
  return ['channels', '/channels/{channelArn}/memberships#operation=batch-create', 'POST'] as const
}

export function getPostChannelsChannelArnMembershipsOperationBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsChannelArnMembershipsOperationBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        ['memberships#operation=batch-create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsChannelArnMembershipsOperationBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']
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
  const mutationDefaults = getPostChannelsChannelArnMembershipsOperationBatchCreateMutationOptions<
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

export function getPostAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreateMutationKey() {
  return [
    'accounts',
    '/accounts/{accountId}/rooms/{roomId}/memberships#operation=batch-create',
    'POST',
  ] as const
}

export function getPostAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.accounts>['rooms']
        >['memberships#operation=batch-create']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.accounts>['rooms']
          >['memberships#operation=batch-create']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.accounts>['rooms']
        >['memberships#operation=batch-create']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.accounts>['rooms']
        >['memberships#operation=batch-create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .rooms(params2)
        ['memberships#operation=batch-create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.accounts>['rooms']
        >['memberships#operation=batch-create']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['rooms']
              >['memberships#operation=batch-create']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.accounts>['rooms']
            >['memberships#operation=batch-create']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<typeof client.accounts>['rooms']
            >['memberships#operation=batch-create']['post']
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
  const mutationDefaults =
    getPostAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreateMutationOptions<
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

export function getPostPhoneNumbersOperationBatchDeleteMutationKey() {
  return [
    'phone-numbers#operation=batch-delete',
    '/phone-numbers#operation=batch-delete',
    'POST',
  ] as const
}

export function getPostPhoneNumbersOperationBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-numbers#operation=batch-delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-numbers#operation=batch-delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['phone-numbers#operation=batch-delete']['post']>[0]
      options: Parameters<(typeof client)['phone-numbers#operation=batch-delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumbersOperationBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-numbers#operation=batch-delete'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumbersOperationBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-numbers#operation=batch-delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-numbers#operation=batch-delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['phone-numbers#operation=batch-delete']['post']>[0]
          options: Parameters<(typeof client)['phone-numbers#operation=batch-delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumbersOperationBatchDeleteMutationOptions<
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

export function getPostAccountsAccountIdUsersOperationSuspendMutationKey() {
  return ['accounts', '/accounts/{accountId}/users#operation=suspend', 'POST'] as const
}

export function getPostAccountsAccountIdUsersOperationSuspendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['users#operation=suspend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['users#operation=suspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['users#operation=suspend']['post']>[0]
      options: Parameters<ReturnType<typeof client.accounts>['users#operation=suspend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdUsersOperationSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['users#operation=suspend'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdUsersOperationSuspend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['users#operation=suspend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounts>['users#operation=suspend']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['users#operation=suspend']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.accounts>['users#operation=suspend']['post']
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
  const mutationDefaults = getPostAccountsAccountIdUsersOperationSuspendMutationOptions<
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

export function getPostAccountsAccountIdUsersOperationUnsuspendMutationKey() {
  return ['accounts', '/accounts/{accountId}/users#operation=unsuspend', 'POST'] as const
}

export function getPostAccountsAccountIdUsersOperationUnsuspendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdUsersOperationUnsuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['users#operation=unsuspend'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdUsersOperationUnsuspend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']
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
  const mutationDefaults = getPostAccountsAccountIdUsersOperationUnsuspendMutationOptions<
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

export function getPostPhoneNumbersOperationBatchUpdateMutationKey() {
  return [
    'phone-numbers#operation=batch-update',
    '/phone-numbers#operation=batch-update',
    'POST',
  ] as const
}

export function getPostPhoneNumbersOperationBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-numbers#operation=batch-update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-numbers#operation=batch-update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['phone-numbers#operation=batch-update']['post']>[0]
      options: Parameters<(typeof client)['phone-numbers#operation=batch-update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumbersOperationBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-numbers#operation=batch-update'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumbersOperationBatchUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-numbers#operation=batch-update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-numbers#operation=batch-update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['phone-numbers#operation=batch-update']['post']>[0]
          options: Parameters<(typeof client)['phone-numbers#operation=batch-update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumbersOperationBatchUpdateMutationOptions<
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

export function getAccountsAccountIdUsersQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/users', params, keyArgs] as const
}

export function getAccountsAccountIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdUsersQueryKey>
  >({
    queryKey: getAccountsAccountIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdUsersMutationKey() {
  return ['accounts', '/accounts/{accountId}/users', 'POST'] as const
}

export function getPostAccountsAccountIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['users']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['users']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdUsersMutationOptions<TError, TOnMutateResult>(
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

export function getAccountsQueryKey(options?: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function getAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsQueryKey>
  >({
    queryKey: getAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountsMutationKey() {
  return ['accounts', '/accounts', 'POST'] as const
}

export function getPostAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.post>[0]
      options?: Parameters<typeof client.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.accounts.post>[0]
          options?: Parameters<typeof client.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppInstancesQueryKey(
  options?: Parameters<(typeof client)['app-instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app-instances', '/app-instances', keyArgs] as const
}

export function getAppInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['app-instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['app-instances']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['app-instances']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['app-instances']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppInstancesQueryKey>
  >({
    queryKey: getAppInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['app-instances'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['app-instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['app-instances']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['app-instances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['app-instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['app-instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['app-instances']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['app-instances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['app-instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAppInstancesMutationKey() {
  return ['app-instances', '/app-instances', 'POST'] as const
}

export function getPostAppInstancesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['app-instances']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['app-instances']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['app-instances']['post']>[0]
      options?: Parameters<(typeof client)['app-instances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-instances'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppInstances<
  TError = Exclude<Awaited<ReturnType<(typeof client)['app-instances']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['app-instances']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['app-instances']['post']>[0]
          options?: Parameters<(typeof client)['app-instances']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppInstancesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppInstancesAppInstanceArnAdminsQueryKey(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app-instances', '/app-instances/{appInstanceArn}/admins', params, keyArgs] as const
}

export function getAppInstancesAppInstanceArnAdminsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppInstancesAppInstanceArnAdminsQueryKey>
  >({
    queryKey: getAppInstancesAppInstanceArnAdminsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['app-instances'](params).admins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppInstancesAppInstanceArnAdmins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstancesAppInstanceArnAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppInstancesAppInstanceArnAdminsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppInstancesAppInstanceArnAdmins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstancesAppInstanceArnAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppInstancesAppInstanceArnAdminsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAppInstancesAppInstanceArnAdminsMutationKey() {
  return ['app-instances', '/app-instances/{appInstanceArn}/admins', 'POST'] as const
}

export function getPostAppInstancesAppInstanceArnAdminsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['app-instances']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppInstancesAppInstanceArnAdminsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-instances'](params).admins.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppInstancesAppInstanceArnAdmins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppInstancesAppInstanceArnAdminsMutationOptions<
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

export function getPostAppInstanceUsersMutationKey() {
  return ['app-instance-users', '/app-instance-users', 'POST'] as const
}

export function getPostAppInstanceUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['app-instance-users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['app-instance-users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['app-instance-users']['post']>[0]
      options?: Parameters<(typeof client)['app-instance-users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppInstanceUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-instance-users'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppInstanceUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['app-instance-users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['app-instance-users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['app-instance-users']['post']>[0]
          options?: Parameters<(typeof client)['app-instance-users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppInstanceUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMeetingsMeetingIdAttendeesQueryKey(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['attendees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meetings', '/meetings/{meetingId}/attendees', params, keyArgs] as const
}

export function getMeetingsMeetingIdAttendeesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['attendees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsMeetingIdAttendeesQueryKey>
  >({
    queryKey: getMeetingsMeetingIdAttendeesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .attendees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMeetingsMeetingIdAttendees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdAttendeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['attendees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMeetingsMeetingIdAttendeesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMeetingsMeetingIdAttendees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdAttendeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['attendees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMeetingsMeetingIdAttendeesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMeetingsMeetingIdAttendeesMutationKey() {
  return ['meetings', '/meetings/{meetingId}/attendees', 'POST'] as const
}

export function getPostMeetingsMeetingIdAttendeesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.meetings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['attendees']['post']>[0]
      options?: Parameters<ReturnType<typeof client.meetings>['attendees']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeetingsMeetingIdAttendeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meetings(params).attendees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeetingsMeetingIdAttendees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.meetings>['attendees']['post']>[0]
          options?: Parameters<ReturnType<typeof client.meetings>['attendees']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMeetingsMeetingIdAttendeesMutationOptions<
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

export function getAccountsAccountIdBotsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['bots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/bots', params, keyArgs] as const
}

export function getAccountsAccountIdBotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['bots']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdBotsQueryKey>
  >({
    queryKey: getAccountsAccountIdBotsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .bots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdBots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdBotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['bots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdBotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdBots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdBotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['bots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdBotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdBotsMutationKey() {
  return ['accounts', '/accounts/{accountId}/bots', 'POST'] as const
}

export function getPostAccountsAccountIdBotsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['bots']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['bots']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdBotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).bots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdBots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['bots']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['bots']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdBotsMutationOptions<TError, TOnMutateResult>(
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

export function getPostChannelsMutationKey() {
  return ['channels', '/channels', 'POST'] as const
}

export function getPostChannelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.post>[0]
      options?: Parameters<typeof client.channels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.channels.post>[0]
          options?: Parameters<typeof client.channels.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChannelsChannelArnBansQueryKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['bans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channelArn}/bans', params, keyArgs] as const
}

export function getChannelsChannelArnBansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['bans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelArnBansQueryKey>
  >({
    queryKey: getChannelsChannelArnBansQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .bans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsChannelArnBans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnBansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['bans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelsChannelArnBansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsChannelArnBans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnBansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['bans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelsChannelArnBansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostChannelsChannelArnBansMutationKey() {
  return ['channels', '/channels/{channelArn}/bans', 'POST'] as const
}

export function getPostChannelsChannelArnBansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['bans']['post']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['bans']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsChannelArnBansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).bans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsChannelArnBans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['bans']['post']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['bans']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsChannelArnBansMutationOptions<TError, TOnMutateResult>(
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

export function getChannelsChannelArnMembershipsQueryKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channelArn}/memberships', params, keyArgs] as const
}

export function getChannelsChannelArnMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelArnMembershipsQueryKey>
  >({
    queryKey: getChannelsChannelArnMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsChannelArnMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelsChannelArnMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsChannelArnMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelsChannelArnMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostChannelsChannelArnMembershipsMutationKey() {
  return ['channels', '/channels/{channelArn}/memberships', 'POST'] as const
}

export function getPostChannelsChannelArnMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['memberships']['post']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['memberships']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsChannelArnMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).memberships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsChannelArnMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['memberships']['post']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['memberships']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsChannelArnMembershipsMutationOptions<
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

export function getChannelsChannelArnModeratorsQueryKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['moderators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channelArn}/moderators', params, keyArgs] as const
}

export function getChannelsChannelArnModeratorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['moderators']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelArnModeratorsQueryKey>
  >({
    queryKey: getChannelsChannelArnModeratorsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .moderators.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsChannelArnModerators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnModeratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['moderators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelsChannelArnModeratorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsChannelArnModerators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnModeratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['moderators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelsChannelArnModeratorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostChannelsChannelArnModeratorsMutationKey() {
  return ['channels', '/channels/{channelArn}/moderators', 'POST'] as const
}

export function getPostChannelsChannelArnModeratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['moderators']['post']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['moderators']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsChannelArnModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).moderators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsChannelArnModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['moderators']['post']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['moderators']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsChannelArnModeratorsMutationOptions<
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

export function getMediaCapturePipelinesQueryKey(
  options?: Parameters<(typeof client)['media-capture-pipelines']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['media-capture-pipelines', '/media-capture-pipelines', keyArgs] as const
}

export function getMediaCapturePipelinesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['media-capture-pipelines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['media-capture-pipelines']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['media-capture-pipelines']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['media-capture-pipelines']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMediaCapturePipelinesQueryKey>
  >({
    queryKey: getMediaCapturePipelinesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['media-capture-pipelines'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMediaCapturePipelines<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['media-capture-pipelines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['media-capture-pipelines']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['media-capture-pipelines']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaCapturePipelinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['media-capture-pipelines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMediaCapturePipelinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMediaCapturePipelines<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['media-capture-pipelines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['media-capture-pipelines']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['media-capture-pipelines']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaCapturePipelinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['media-capture-pipelines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMediaCapturePipelinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMediaCapturePipelinesMutationKey() {
  return ['media-capture-pipelines', '/media-capture-pipelines', 'POST'] as const
}

export function getPostMediaCapturePipelinesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['media-capture-pipelines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['media-capture-pipelines']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['media-capture-pipelines']['post']>[0]
      options?: Parameters<(typeof client)['media-capture-pipelines']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMediaCapturePipelinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-capture-pipelines'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMediaCapturePipelines<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['media-capture-pipelines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['media-capture-pipelines']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['media-capture-pipelines']['post']>[0]
          options?: Parameters<(typeof client)['media-capture-pipelines']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMediaCapturePipelinesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMeetingsQueryKey(options?: Parameters<typeof client.meetings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meetings', '/meetings', keyArgs] as const
}

export function getMeetingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.meetings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.meetings.get>>['error'], null>,
>(options?: Parameters<typeof client.meetings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.meetings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsQueryKey>
  >({
    queryKey: getMeetingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.meetings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeetings<
  TData = Extract<Awaited<ReturnType<typeof client.meetings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.meetings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.meetings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.meetings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeetingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeetings<
  TData = Extract<Awaited<ReturnType<typeof client.meetings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.meetings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.meetings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.meetings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeetingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMeetingsMutationKey() {
  return ['meetings', '/meetings', 'POST'] as const
}

export function getPostMeetingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.meetings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.meetings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.meetings.post>[0]
      options?: Parameters<typeof client.meetings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeetingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meetings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeetings<
  TError = Exclude<Awaited<ReturnType<typeof client.meetings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.meetings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.meetings.post>[0]
          options?: Parameters<typeof client.meetings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMeetingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMeetingsMeetingIdDialOutsMutationKey() {
  return ['meetings', '/meetings/{meetingId}/dial-outs', 'POST'] as const
}

export function getPostMeetingsMeetingIdDialOutsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['dial-outs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.meetings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['dial-outs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['dial-outs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.meetings>['dial-outs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeetingsMeetingIdDialOutsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meetings(params)['dial-outs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeetingsMeetingIdDialOuts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['dial-outs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['dial-outs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.meetings>['dial-outs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.meetings>['dial-outs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMeetingsMeetingIdDialOutsMutationOptions<TError, TOnMutateResult>(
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

export function getPostMeetingsOperationCreateAttendeesMutationKey() {
  return [
    'meetings#operation=create-attendees',
    '/meetings#operation=create-attendees',
    'POST',
  ] as const
}

export function getPostMeetingsOperationCreateAttendeesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['meetings#operation=create-attendees']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['meetings#operation=create-attendees']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['meetings#operation=create-attendees']['post']>[0]
      options: Parameters<(typeof client)['meetings#operation=create-attendees']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeetingsOperationCreateAttendeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['meetings#operation=create-attendees'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMeetingsOperationCreateAttendees<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['meetings#operation=create-attendees']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['meetings#operation=create-attendees']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['meetings#operation=create-attendees']['post']>[0]
          options: Parameters<(typeof client)['meetings#operation=create-attendees']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMeetingsOperationCreateAttendeesMutationOptions<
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

export function getPhoneNumberOrdersQueryKey(
  options?: Parameters<(typeof client)['phone-number-orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone-number-orders', '/phone-number-orders', keyArgs] as const
}

export function getPhoneNumberOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['phone-number-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number-orders']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['phone-number-orders']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-number-orders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumberOrdersQueryKey>
  >({
    queryKey: getPhoneNumberOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['phone-number-orders'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePhoneNumberOrders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['phone-number-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number-orders']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-number-orders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumberOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['phone-number-orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPhoneNumberOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePhoneNumberOrders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['phone-number-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number-orders']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-number-orders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumberOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['phone-number-orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPhoneNumberOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPhoneNumberOrdersMutationKey() {
  return ['phone-number-orders', '/phone-number-orders', 'POST'] as const
}

export function getPostPhoneNumberOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number-orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-number-orders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['phone-number-orders']['post']>[0]
      options?: Parameters<(typeof client)['phone-number-orders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumberOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-number-orders'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumberOrders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number-orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-number-orders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['phone-number-orders']['post']>[0]
          options?: Parameters<(typeof client)['phone-number-orders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumberOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVoiceConnectorsVoiceConnectorIdProxySessionsQueryKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/proxy-sessions',
    params,
    keyArgs,
  ] as const
}

export function getVoiceConnectorsVoiceConnectorIdProxySessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVoiceConnectorsVoiceConnectorIdProxySessionsQueryKey>
  >({
    queryKey: getVoiceConnectorsVoiceConnectorIdProxySessionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['voice-connectors'](params)['proxy-sessions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVoiceConnectorsVoiceConnectorIdProxySessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdProxySessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdProxySessionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVoiceConnectorsVoiceConnectorIdProxySessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdProxySessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdProxySessionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVoiceConnectorsVoiceConnectorIdProxySessionsMutationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/proxy-sessions',
    'POST',
  ] as const
}

export function getPostVoiceConnectorsVoiceConnectorIdProxySessionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVoiceConnectorsVoiceConnectorIdProxySessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params)['proxy-sessions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVoiceConnectorsVoiceConnectorIdProxySessions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']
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
  const mutationDefaults = getPostVoiceConnectorsVoiceConnectorIdProxySessionsMutationOptions<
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

export function getAccountsAccountIdRoomsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['rooms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/rooms', params, keyArgs] as const
}

export function getAccountsAccountIdRoomsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['rooms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdRoomsQueryKey>
  >({
    queryKey: getAccountsAccountIdRoomsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .rooms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdRooms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['rooms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdRoomsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdRooms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['rooms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdRoomsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdRoomsMutationKey() {
  return ['accounts', '/accounts/{accountId}/rooms', 'POST'] as const
}

export function getPostAccountsAccountIdRoomsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['rooms']['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['rooms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdRoomsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).rooms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdRooms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['rooms']['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['rooms']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdRoomsMutationOptions<TError, TOnMutateResult>(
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

export function getAccountsAccountIdRoomsRoomIdMembershipsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/{accountId}/rooms/{roomId}/memberships',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountsAccountIdRoomsRoomIdMembershipsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdRoomsRoomIdMembershipsQueryKey>
  >({
    queryKey: getAccountsAccountIdRoomsRoomIdMembershipsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .rooms(params2)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdRoomsRoomIdMemberships<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdRoomsRoomIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdRoomsRoomIdMembershipsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdRoomsRoomIdMemberships<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdRoomsRoomIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdRoomsRoomIdMembershipsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdRoomsRoomIdMembershipsMutationKey() {
  return ['accounts', '/accounts/{accountId}/rooms/{roomId}/memberships', 'POST'] as const
}

export function getPostAccountsAccountIdRoomsRoomIdMembershipsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdRoomsRoomIdMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .rooms(params2)
        .memberships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdRoomsRoomIdMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']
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
  const mutationDefaults = getPostAccountsAccountIdRoomsRoomIdMembershipsMutationOptions<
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

export function getSipMediaApplicationsQueryKey(
  options?: Parameters<(typeof client)['sip-media-applications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sip-media-applications', '/sip-media-applications', keyArgs] as const
}

export function getSipMediaApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sip-media-applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sip-media-applications']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['sip-media-applications']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['sip-media-applications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSipMediaApplicationsQueryKey>
  >({
    queryKey: getSipMediaApplicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sip-media-applications'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSipMediaApplications<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sip-media-applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sip-media-applications']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['sip-media-applications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSipMediaApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['sip-media-applications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSipMediaApplicationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSipMediaApplications<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sip-media-applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sip-media-applications']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['sip-media-applications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSipMediaApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['sip-media-applications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSipMediaApplicationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSipMediaApplicationsMutationKey() {
  return ['sip-media-applications', '/sip-media-applications', 'POST'] as const
}

export function getPostSipMediaApplicationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sip-media-applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['sip-media-applications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['sip-media-applications']['post']>[0]
      options?: Parameters<(typeof client)['sip-media-applications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSipMediaApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sip-media-applications'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSipMediaApplications<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sip-media-applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['sip-media-applications']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['sip-media-applications']['post']>[0]
          options?: Parameters<(typeof client)['sip-media-applications']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSipMediaApplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSipMediaApplicationsSipMediaApplicationIdCallsMutationKey() {
  return [
    'sip-media-applications',
    '/sip-media-applications/{sipMediaApplicationId}/calls',
    'POST',
  ] as const
}

export function getPostSipMediaApplicationsSipMediaApplicationIdCallsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sip-media-applications']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['sip-media-applications']>['calls']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['sip-media-applications']>['calls']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSipMediaApplicationsSipMediaApplicationIdCallsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sip-media-applications'](params).calls.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSipMediaApplicationsSipMediaApplicationIdCalls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['sip-media-applications']>['calls']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['sip-media-applications']>['calls']['post']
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
  const mutationDefaults = getPostSipMediaApplicationsSipMediaApplicationIdCallsMutationOptions<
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

export function getSipRulesQueryKey(options?: Parameters<(typeof client)['sip-rules']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sip-rules', '/sip-rules', keyArgs] as const
}

export function getSipRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sip-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['sip-rules']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['sip-rules']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['sip-rules']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSipRulesQueryKey>
  >({
    queryKey: getSipRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sip-rules'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSipRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sip-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['sip-rules']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['sip-rules']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSipRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['sip-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSipRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSipRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sip-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['sip-rules']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['sip-rules']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSipRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['sip-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSipRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSipRulesMutationKey() {
  return ['sip-rules', '/sip-rules', 'POST'] as const
}

export function getPostSipRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sip-rules']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['sip-rules']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['sip-rules']['post']>[0]
      options?: Parameters<(typeof client)['sip-rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSipRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sip-rules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSipRules<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sip-rules']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['sip-rules']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['sip-rules']['post']>[0]
          options?: Parameters<(typeof client)['sip-rules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSipRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdUsersOperationCreateMutationKey() {
  return ['accounts', '/accounts/{accountId}/users#operation=create', 'POST'] as const
}

export function getPostAccountsAccountIdUsersOperationCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['users#operation=create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['users#operation=create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['users#operation=create']['post']>[0]
      options: Parameters<ReturnType<typeof client.accounts>['users#operation=create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdUsersOperationCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['users#operation=create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdUsersOperationCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['users#operation=create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['users#operation=create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['users#operation=create']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.accounts>['users#operation=create']['post']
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
  const mutationDefaults = getPostAccountsAccountIdUsersOperationCreateMutationOptions<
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

export function getVoiceConnectorsQueryKey(
  options?: Parameters<(typeof client)['voice-connectors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['voice-connectors', '/voice-connectors', keyArgs] as const
}

export function getVoiceConnectorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['voice-connectors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['voice-connectors']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['voice-connectors']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['voice-connectors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVoiceConnectorsQueryKey>
  >({
    queryKey: getVoiceConnectorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['voice-connectors'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVoiceConnectors<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['voice-connectors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['voice-connectors']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['voice-connectors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['voice-connectors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVoiceConnectorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVoiceConnectors<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['voice-connectors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['voice-connectors']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['voice-connectors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['voice-connectors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVoiceConnectorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostVoiceConnectorsMutationKey() {
  return ['voice-connectors', '/voice-connectors', 'POST'] as const
}

export function getPostVoiceConnectorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['voice-connectors']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['voice-connectors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['voice-connectors']['post']>[0]
      options?: Parameters<(typeof client)['voice-connectors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVoiceConnectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVoiceConnectors<
  TError = Exclude<Awaited<ReturnType<(typeof client)['voice-connectors']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['voice-connectors']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['voice-connectors']['post']>[0]
          options?: Parameters<(typeof client)['voice-connectors']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVoiceConnectorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVoiceConnectorGroupsQueryKey(
  options?: Parameters<(typeof client)['voice-connector-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['voice-connector-groups', '/voice-connector-groups', keyArgs] as const
}

export function getVoiceConnectorGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['voice-connector-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['voice-connector-groups']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['voice-connector-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['voice-connector-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVoiceConnectorGroupsQueryKey>
  >({
    queryKey: getVoiceConnectorGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['voice-connector-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVoiceConnectorGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['voice-connector-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['voice-connector-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['voice-connector-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['voice-connector-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVoiceConnectorGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVoiceConnectorGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['voice-connector-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['voice-connector-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['voice-connector-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['voice-connector-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVoiceConnectorGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostVoiceConnectorGroupsMutationKey() {
  return ['voice-connector-groups', '/voice-connector-groups', 'POST'] as const
}

export function getPostVoiceConnectorGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['voice-connector-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['voice-connector-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['voice-connector-groups']['post']>[0]
      options?: Parameters<(typeof client)['voice-connector-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVoiceConnectorGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connector-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVoiceConnectorGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['voice-connector-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['voice-connector-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['voice-connector-groups']['post']>[0]
          options?: Parameters<(typeof client)['voice-connector-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVoiceConnectorGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountsAccountIdQueryKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{accountId}', params] as const
}

export function getAccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdQueryKey>
  >({
    queryKey: getAccountsAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsAccountIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsAccountIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountsAccountIdMutationKey() {
  return ['accounts', '/accounts/{accountId}', 'POST'] as const
}

export function getPostAccountsAccountIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['post']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['post']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccountsAccountIdMutationKey() {
  return ['accounts', '/accounts/{accountId}', 'DELETE'] as const
}

export function getDeleteAccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountsAccountIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppInstancesAppInstanceArnQueryKey(
  params: Parameters<(typeof client)['app-instances']>[0],
) {
  return ['app-instances', '/app-instances/{appInstanceArn}', params] as const
}

export function getAppInstancesAppInstanceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: Parameters<ReturnType<(typeof client)['app-instances']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppInstancesAppInstanceArnQueryKey>
  >({
    queryKey: getAppInstancesAppInstanceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['app-instances'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppInstancesAppInstanceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstancesAppInstanceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['app-instances']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppInstancesAppInstanceArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppInstancesAppInstanceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstancesAppInstanceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['app-instances']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppInstancesAppInstanceArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppInstancesAppInstanceArnMutationKey() {
  return ['app-instances', '/app-instances/{appInstanceArn}', 'PUT'] as const
}

export function getPutAppInstancesAppInstanceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['app-instances']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['app-instances']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['app-instances']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppInstancesAppInstanceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-instances'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppInstancesAppInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['app-instances']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['app-instances']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppInstancesAppInstanceArnMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppInstancesAppInstanceArnMutationKey() {
  return ['app-instances', '/app-instances/{appInstanceArn}', 'DELETE'] as const
}

export function getDeleteAppInstancesAppInstanceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['app-instances']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['app-instances']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['app-instances']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppInstancesAppInstanceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-instances'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppInstancesAppInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['app-instances']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['app-instances']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppInstancesAppInstanceArnMutationOptions<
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

export function getAppInstancesAppInstanceArnAdminsAppInstanceAdminArnQueryKey(
  params: Parameters<(typeof client)['app-instances']>[0],
  params2: Parameters<ReturnType<(typeof client)['app-instances']>['admins']>[0],
) {
  return [
    'app-instances',
    '/app-instances/{appInstanceArn}/admins/{appInstanceAdminArn}',
    params,
    params2,
  ] as const
}

export function getAppInstancesAppInstanceArnAdminsAppInstanceAdminArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  params2: Parameters<ReturnType<(typeof client)['app-instances']>['admins']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppInstancesAppInstanceArnAdminsAppInstanceAdminArnQueryKey>
  >({
    queryKey: getAppInstancesAppInstanceArnAdminsAppInstanceAdminArnQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['app-instances'](params)
        .admins(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAppInstancesAppInstanceArnAdminsAppInstanceAdminArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  params2: Parameters<ReturnType<(typeof client)['app-instances']>['admins']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstancesAppInstanceArnAdminsAppInstanceAdminArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppInstancesAppInstanceArnAdminsAppInstanceAdminArnQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppInstancesAppInstanceArnAdminsAppInstanceAdminArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  params2: Parameters<ReturnType<(typeof client)['app-instances']>['admins']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstancesAppInstanceArnAdminsAppInstanceAdminArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppInstancesAppInstanceArnAdminsAppInstanceAdminArnQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArnMutationKey() {
  return [
    'app-instances',
    '/app-instances/{appInstanceArn}/admins/{appInstanceAdminArn}',
    'DELETE',
  ] as const
}

export function getDeleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  params2: Parameters<ReturnType<(typeof client)['app-instances']>['admins']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-instances'](params)
        .admins(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  params2: Parameters<ReturnType<(typeof client)['app-instances']>['admins']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']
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
  const mutationDefaults =
    getDeleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArnMutationOptions<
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

export function getAppInstancesAppInstanceArnStreamingConfigurationsQueryKey(
  params: Parameters<(typeof client)['app-instances']>[0],
) {
  return [
    'app-instances',
    '/app-instances/{appInstanceArn}/streaming-configurations',
    params,
  ] as const
}

export function getAppInstancesAppInstanceArnStreamingConfigurationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppInstancesAppInstanceArnStreamingConfigurationsQueryKey>
  >({
    queryKey: getAppInstancesAppInstanceArnStreamingConfigurationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['app-instances'](params)['streaming-configurations'].get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useAppInstancesAppInstanceArnStreamingConfigurations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstancesAppInstanceArnStreamingConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppInstancesAppInstanceArnStreamingConfigurationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppInstancesAppInstanceArnStreamingConfigurations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstancesAppInstanceArnStreamingConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppInstancesAppInstanceArnStreamingConfigurationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppInstancesAppInstanceArnStreamingConfigurationsMutationKey() {
  return [
    'app-instances',
    '/app-instances/{appInstanceArn}/streaming-configurations',
    'PUT',
  ] as const
}

export function getPutAppInstancesAppInstanceArnStreamingConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['app-instances']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppInstancesAppInstanceArnStreamingConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-instances'](params)['streaming-configurations'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutAppInstancesAppInstanceArnStreamingConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']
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
  const mutationDefaults = getPutAppInstancesAppInstanceArnStreamingConfigurationsMutationOptions<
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

export function getDeleteAppInstancesAppInstanceArnStreamingConfigurationsMutationKey() {
  return [
    'app-instances',
    '/app-instances/{appInstanceArn}/streaming-configurations',
    'DELETE',
  ] as const
}

export function getDeleteAppInstancesAppInstanceArnStreamingConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['app-instances']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppInstancesAppInstanceArnStreamingConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-instances'](params)[
        'streaming-configurations'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppInstancesAppInstanceArnStreamingConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']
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
  const mutationDefaults =
    getDeleteAppInstancesAppInstanceArnStreamingConfigurationsMutationOptions<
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

export function getAppInstanceUsersAppInstanceUserArnQueryKey(
  params: Parameters<(typeof client)['app-instance-users']>[0],
) {
  return ['app-instance-users', '/app-instance-users/{appInstanceUserArn}', params] as const
}

export function getAppInstanceUsersAppInstanceUserArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instance-users']>[0],
  options?: Parameters<ReturnType<(typeof client)['app-instance-users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppInstanceUsersAppInstanceUserArnQueryKey>
  >({
    queryKey: getAppInstanceUsersAppInstanceUserArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['app-instance-users'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppInstanceUsersAppInstanceUserArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instance-users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstanceUsersAppInstanceUserArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['app-instance-users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppInstanceUsersAppInstanceUserArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppInstanceUsersAppInstanceUserArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instance-users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstanceUsersAppInstanceUserArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['app-instance-users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppInstanceUsersAppInstanceUserArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppInstanceUsersAppInstanceUserArnMutationKey() {
  return ['app-instance-users', '/app-instance-users/{appInstanceUserArn}', 'PUT'] as const
}

export function getPutAppInstanceUsersAppInstanceUserArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['app-instance-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['app-instance-users']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['app-instance-users']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppInstanceUsersAppInstanceUserArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-instance-users'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppInstanceUsersAppInstanceUserArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['app-instance-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['app-instance-users']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['app-instance-users']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppInstanceUsersAppInstanceUserArnMutationOptions<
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

export function getDeleteAppInstanceUsersAppInstanceUserArnMutationKey() {
  return ['app-instance-users', '/app-instance-users/{appInstanceUserArn}', 'DELETE'] as const
}

export function getDeleteAppInstanceUsersAppInstanceUserArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['app-instance-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['app-instance-users']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['app-instance-users']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppInstanceUsersAppInstanceUserArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-instance-users'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppInstanceUsersAppInstanceUserArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['app-instance-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['app-instance-users']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['app-instance-users']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppInstanceUsersAppInstanceUserArnMutationOptions<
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

export function getMeetingsMeetingIdAttendeesAttendeeIdQueryKey(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
) {
  return ['meetings', '/meetings/{meetingId}/attendees/{attendeeId}', params, params2] as const
}

export function getMeetingsMeetingIdAttendeesAttendeeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsMeetingIdAttendeesAttendeeIdQueryKey>
  >({
    queryKey: getMeetingsMeetingIdAttendeesAttendeeIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .attendees(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMeetingsMeetingIdAttendeesAttendeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdAttendeesAttendeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMeetingsMeetingIdAttendeesAttendeeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMeetingsMeetingIdAttendeesAttendeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdAttendeesAttendeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMeetingsMeetingIdAttendeesAttendeeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMeetingsMeetingIdAttendeesAttendeeIdMutationKey() {
  return ['meetings', '/meetings/{meetingId}/attendees/{attendeeId}', 'DELETE'] as const
}

export function getDeleteMeetingsMeetingIdAttendeesAttendeeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeetingsMeetingIdAttendeesAttendeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meetings(params).attendees(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMeetingsMeetingIdAttendeesAttendeeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']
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
  const mutationDefaults = getDeleteMeetingsMeetingIdAttendeesAttendeeIdMutationOptions<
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

export function getChannelsChannelArnQueryKey(params: Parameters<typeof client.channels>[0]) {
  return ['channels', '/channels/{channelArn}', params] as const
}

export function getChannelsChannelArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelArnQueryKey>
  >({
    queryKey: getChannelsChannelArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsChannelArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChannelsChannelArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChannelsChannelArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChannelsChannelArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutChannelsChannelArnMutationKey() {
  return ['channels', '/channels/{channelArn}', 'PUT'] as const
}

export function getPutChannelsChannelArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['put']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsChannelArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelsChannelArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['put']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChannelsChannelArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChannelsChannelArnMutationKey() {
  return ['channels', '/channels/{channelArn}', 'DELETE'] as const
}

export function getDeleteChannelsChannelArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsChannelArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsChannelArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChannelsChannelArnMutationOptions<TError, TOnMutateResult>(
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

export function getChannelsChannelArnBansMemberArnQueryKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['bans']>[0],
) {
  return ['channels', '/channels/{channelArn}/bans/{memberArn}', params, params2] as const
}

export function getChannelsChannelArnBansMemberArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['bans']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelArnBansMemberArnQueryKey>
  >({
    queryKey: getChannelsChannelArnBansMemberArnQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .bans(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsChannelArnBansMemberArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['bans']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnBansMemberArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelsChannelArnBansMemberArnQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsChannelArnBansMemberArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['bans']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnBansMemberArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelsChannelArnBansMemberArnQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteChannelsChannelArnBansMemberArnMutationKey() {
  return ['channels', '/channels/{channelArn}/bans/{memberArn}', 'DELETE'] as const
}

export function getDeleteChannelsChannelArnBansMemberArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['bans']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsChannelArnBansMemberArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).bans(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsChannelArnBansMemberArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['bans']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChannelsChannelArnBansMemberArnMutationOptions<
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

export function getChannelsChannelArnMembershipsMemberArnQueryKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['memberships']>[0],
) {
  return ['channels', '/channels/{channelArn}/memberships/{memberArn}', params, params2] as const
}

export function getChannelsChannelArnMembershipsMemberArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['memberships']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelArnMembershipsMemberArnQueryKey>
  >({
    queryKey: getChannelsChannelArnMembershipsMemberArnQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .memberships(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsChannelArnMembershipsMemberArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['memberships']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnMembershipsMemberArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelsChannelArnMembershipsMemberArnQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsChannelArnMembershipsMemberArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['memberships']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnMembershipsMemberArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelsChannelArnMembershipsMemberArnQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteChannelsChannelArnMembershipsMemberArnMutationKey() {
  return ['channels', '/channels/{channelArn}/memberships/{memberArn}', 'DELETE'] as const
}

export function getDeleteChannelsChannelArnMembershipsMemberArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsChannelArnMembershipsMemberArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .memberships(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsChannelArnMembershipsMemberArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['memberships']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']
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
  const mutationDefaults = getDeleteChannelsChannelArnMembershipsMemberArnMutationOptions<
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

export function getChannelsChannelArnMessagesMessageIdQueryKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
) {
  return ['channels', '/channels/{channelArn}/messages/{messageId}', params, params2] as const
}

export function getChannelsChannelArnMessagesMessageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelArnMessagesMessageIdQueryKey>
  >({
    queryKey: getChannelsChannelArnMessagesMessageIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .messages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsChannelArnMessagesMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnMessagesMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelsChannelArnMessagesMessageIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsChannelArnMessagesMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnMessagesMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelsChannelArnMessagesMessageIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutChannelsChannelArnMessagesMessageIdMutationKey() {
  return ['channels', '/channels/{channelArn}/messages/{messageId}', 'PUT'] as const
}

export function getPutChannelsChannelArnMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsChannelArnMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).messages(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelsChannelArnMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChannelsChannelArnMessagesMessageIdMutationOptions<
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

export function getDeleteChannelsChannelArnMessagesMessageIdMutationKey() {
  return ['channels', '/channels/{channelArn}/messages/{messageId}', 'DELETE'] as const
}

export function getDeleteChannelsChannelArnMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsChannelArnMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).messages(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsChannelArnMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['messages']>['delete']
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
  const mutationDefaults = getDeleteChannelsChannelArnMessagesMessageIdMutationOptions<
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

export function getChannelsChannelArnModeratorsChannelModeratorArnQueryKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['moderators']>[0],
) {
  return [
    'channels',
    '/channels/{channelArn}/moderators/{channelModeratorArn}',
    params,
    params2,
  ] as const
}

export function getChannelsChannelArnModeratorsChannelModeratorArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['moderators']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelArnModeratorsChannelModeratorArnQueryKey>
  >({
    queryKey: getChannelsChannelArnModeratorsChannelModeratorArnQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .moderators(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsChannelArnModeratorsChannelModeratorArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['moderators']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnModeratorsChannelModeratorArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelsChannelArnModeratorsChannelModeratorArnQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsChannelArnModeratorsChannelModeratorArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['moderators']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnModeratorsChannelModeratorArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelsChannelArnModeratorsChannelModeratorArnQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteChannelsChannelArnModeratorsChannelModeratorArnMutationKey() {
  return ['channels', '/channels/{channelArn}/moderators/{channelModeratorArn}', 'DELETE'] as const
}

export function getDeleteChannelsChannelArnModeratorsChannelModeratorArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['moderators']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsChannelArnModeratorsChannelModeratorArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .channels(params)
        .moderators(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsChannelArnModeratorsChannelModeratorArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['moderators']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']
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
  const mutationDefaults = getDeleteChannelsChannelArnModeratorsChannelModeratorArnMutationOptions<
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

export function getAccountsAccountIdBotsBotIdEventsConfigurationQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
) {
  return [
    'accounts',
    '/accounts/{accountId}/bots/{botId}/events-configuration',
    params,
    params2,
  ] as const
}

export function getAccountsAccountIdBotsBotIdEventsConfigurationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdBotsBotIdEventsConfigurationQueryKey>
  >({
    queryKey: getAccountsAccountIdBotsBotIdEventsConfigurationQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .bots(params2)
        ['events-configuration'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdBotsBotIdEventsConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdBotsBotIdEventsConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdBotsBotIdEventsConfigurationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdBotsBotIdEventsConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdBotsBotIdEventsConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdBotsBotIdEventsConfigurationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAccountIdBotsBotIdEventsConfigurationMutationKey() {
  return ['accounts', '/accounts/{accountId}/bots/{botId}/events-configuration', 'PUT'] as const
}

export function getPutAccountsAccountIdBotsBotIdEventsConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountIdBotsBotIdEventsConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .bots(params2)
        ['events-configuration'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAccountIdBotsBotIdEventsConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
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
  const mutationDefaults = getPutAccountsAccountIdBotsBotIdEventsConfigurationMutationOptions<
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

export function getDeleteAccountsAccountIdBotsBotIdEventsConfigurationMutationKey() {
  return ['accounts', '/accounts/{accountId}/bots/{botId}/events-configuration', 'DELETE'] as const
}

export function getDeleteAccountsAccountIdBotsBotIdEventsConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdBotsBotIdEventsConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .bots(params2)
        ['events-configuration'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountIdBotsBotIdEventsConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.accounts>['bots']
              >['events-configuration']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['delete']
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
  const mutationDefaults = getDeleteAccountsAccountIdBotsBotIdEventsConfigurationMutationOptions<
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

export function getMediaCapturePipelinesMediaPipelineIdQueryKey(
  params: Parameters<(typeof client)['media-capture-pipelines']>[0],
) {
  return ['media-capture-pipelines', '/media-capture-pipelines/{mediaPipelineId}', params] as const
}

export function getMediaCapturePipelinesMediaPipelineIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-capture-pipelines']>[0],
  options?: Parameters<ReturnType<(typeof client)['media-capture-pipelines']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMediaCapturePipelinesMediaPipelineIdQueryKey>
  >({
    queryKey: getMediaCapturePipelinesMediaPipelineIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['media-capture-pipelines'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMediaCapturePipelinesMediaPipelineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-capture-pipelines']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaCapturePipelinesMediaPipelineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['media-capture-pipelines']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMediaCapturePipelinesMediaPipelineIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMediaCapturePipelinesMediaPipelineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-capture-pipelines']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMediaCapturePipelinesMediaPipelineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['media-capture-pipelines']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMediaCapturePipelinesMediaPipelineIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMediaCapturePipelinesMediaPipelineIdMutationKey() {
  return [
    'media-capture-pipelines',
    '/media-capture-pipelines/{mediaPipelineId}',
    'DELETE',
  ] as const
}

export function getDeleteMediaCapturePipelinesMediaPipelineIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['media-capture-pipelines']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMediaCapturePipelinesMediaPipelineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['media-capture-pipelines'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMediaCapturePipelinesMediaPipelineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['media-capture-pipelines']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMediaCapturePipelinesMediaPipelineIdMutationOptions<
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

export function getMeetingsMeetingIdQueryKey(params: Parameters<typeof client.meetings>[0]) {
  return ['meetings', '/meetings/{meetingId}', params] as const
}

export function getMeetingsMeetingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsMeetingIdQueryKey>
  >({
    queryKey: getMeetingsMeetingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMeetingsMeetingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeetingsMeetingIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeetingsMeetingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeetingsMeetingIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteMeetingsMeetingIdMutationKey() {
  return ['meetings', '/meetings/{meetingId}', 'DELETE'] as const
}

export function getDeleteMeetingsMeetingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.meetings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.meetings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.meetings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeetingsMeetingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meetings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMeetingsMeetingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.meetings>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.meetings>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMeetingsMeetingIdMutationOptions<TError, TOnMutateResult>(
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

export function getPhoneNumbersPhoneNumberIdQueryKey(
  params: Parameters<(typeof client)['phone-numbers']>[0],
) {
  return ['phone-numbers', '/phone-numbers/{phoneNumberId}', params] as const
}

export function getPhoneNumbersPhoneNumberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-numbers']>[0],
  options?: Parameters<ReturnType<(typeof client)['phone-numbers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersPhoneNumberIdQueryKey>
  >({
    queryKey: getPhoneNumbersPhoneNumberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['phone-numbers'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePhoneNumbersPhoneNumberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-numbers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumbersPhoneNumberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['phone-numbers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPhoneNumbersPhoneNumberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePhoneNumbersPhoneNumberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-numbers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumbersPhoneNumberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['phone-numbers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPhoneNumbersPhoneNumberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPhoneNumbersPhoneNumberIdMutationKey() {
  return ['phone-numbers', '/phone-numbers/{phoneNumberId}', 'POST'] as const
}

export function getPostPhoneNumbersPhoneNumberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['phone-numbers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['phone-numbers']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['phone-numbers']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumbersPhoneNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-numbers'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['phone-numbers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['phone-numbers']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['phone-numbers']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumbersPhoneNumberIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeletePhoneNumbersPhoneNumberIdMutationKey() {
  return ['phone-numbers', '/phone-numbers/{phoneNumberId}', 'DELETE'] as const
}

export function getDeletePhoneNumbersPhoneNumberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['phone-numbers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['phone-numbers']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['phone-numbers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneNumbersPhoneNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-numbers'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['phone-numbers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['phone-numbers']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['phone-numbers']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePhoneNumbersPhoneNumberIdMutationOptions<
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

export function getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdQueryKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  params2: Parameters<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>[0],
) {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/proxy-sessions/{proxySessionId}',
    params,
    params2,
  ] as const
}

export function getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  params2: Parameters<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdQueryKey>
  >({
    queryKey: getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['voice-connectors'](params)
        ['proxy-sessions'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  params2: Parameters<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  params2: Parameters<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdMutationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/proxy-sessions/{proxySessionId}',
    'POST',
  ] as const
}

export function getPostVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  params2: Parameters<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params)
        ['proxy-sessions'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  params2: Parameters<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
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
  const mutationDefaults =
    getPostVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdMutationOptions<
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

export function getDeleteVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdMutationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/proxy-sessions/{proxySessionId}',
    'DELETE',
  ] as const
}

export function getDeleteVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  params2: Parameters<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params)
        ['proxy-sessions'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  params2: Parameters<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['delete']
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
  const mutationDefaults =
    getDeleteVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdMutationOptions<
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

export function getAccountsAccountIdRoomsRoomIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
) {
  return ['accounts', '/accounts/{accountId}/rooms/{roomId}', params, params2] as const
}

export function getAccountsAccountIdRoomsRoomIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdRoomsRoomIdQueryKey>
  >({
    queryKey: getAccountsAccountIdRoomsRoomIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .rooms(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdRoomsRoomId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdRoomsRoomIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdRoomsRoomIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdRoomsRoomId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdRoomsRoomIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdRoomsRoomIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdRoomsRoomIdMutationKey() {
  return ['accounts', '/accounts/{accountId}/rooms/{roomId}', 'POST'] as const
}

export function getPostAccountsAccountIdRoomsRoomIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdRoomsRoomIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).rooms(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdRoomsRoomId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdRoomsRoomIdMutationOptions<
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

export function getDeleteAccountsAccountIdRoomsRoomIdMutationKey() {
  return ['accounts', '/accounts/{accountId}/rooms/{roomId}', 'DELETE'] as const
}

export function getDeleteAccountsAccountIdRoomsRoomIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdRoomsRoomIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).rooms(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountIdRoomsRoomId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountsAccountIdRoomsRoomIdMutationOptions<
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

export function getPostAccountsAccountIdRoomsRoomIdMembershipsMemberIdMutationKey() {
  return [
    'accounts',
    '/accounts/{accountId}/rooms/{roomId}/memberships/{memberId}',
    'POST',
  ] as const
}

export function getPostAccountsAccountIdRoomsRoomIdMembershipsMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdRoomsRoomIdMembershipsMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .rooms(params2)
        .memberships(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdRoomsRoomIdMembershipsMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']
            >['post']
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
  const mutationDefaults = getPostAccountsAccountIdRoomsRoomIdMembershipsMemberIdMutationOptions<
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

export function getDeleteAccountsAccountIdRoomsRoomIdMembershipsMemberIdMutationKey() {
  return [
    'accounts',
    '/accounts/{accountId}/rooms/{roomId}/memberships/{memberId}',
    'DELETE',
  ] as const
}

export function getDeleteAccountsAccountIdRoomsRoomIdMembershipsMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdRoomsRoomIdMembershipsMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .rooms(params2)
        .memberships(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountIdRoomsRoomIdMembershipsMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']
            >['delete']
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
  const mutationDefaults = getDeleteAccountsAccountIdRoomsRoomIdMembershipsMemberIdMutationOptions<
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

export function getSipMediaApplicationsSipMediaApplicationIdQueryKey(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
) {
  return [
    'sip-media-applications',
    '/sip-media-applications/{sipMediaApplicationId}',
    params,
  ] as const
}

export function getSipMediaApplicationsSipMediaApplicationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSipMediaApplicationsSipMediaApplicationIdQueryKey>
  >({
    queryKey: getSipMediaApplicationsSipMediaApplicationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sip-media-applications'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSipMediaApplicationsSipMediaApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSipMediaApplicationsSipMediaApplicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSipMediaApplicationsSipMediaApplicationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSipMediaApplicationsSipMediaApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSipMediaApplicationsSipMediaApplicationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSipMediaApplicationsSipMediaApplicationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSipMediaApplicationsSipMediaApplicationIdMutationKey() {
  return [
    'sip-media-applications',
    '/sip-media-applications/{sipMediaApplicationId}',
    'PUT',
  ] as const
}

export function getPutSipMediaApplicationsSipMediaApplicationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sip-media-applications']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['sip-media-applications']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSipMediaApplicationsSipMediaApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sip-media-applications'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSipMediaApplicationsSipMediaApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['sip-media-applications']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSipMediaApplicationsSipMediaApplicationIdMutationOptions<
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

export function getDeleteSipMediaApplicationsSipMediaApplicationIdMutationKey() {
  return [
    'sip-media-applications',
    '/sip-media-applications/{sipMediaApplicationId}',
    'DELETE',
  ] as const
}

export function getDeleteSipMediaApplicationsSipMediaApplicationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sip-media-applications']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSipMediaApplicationsSipMediaApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sip-media-applications'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSipMediaApplicationsSipMediaApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSipMediaApplicationsSipMediaApplicationIdMutationOptions<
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

export function getSipRulesSipRuleIdQueryKey(params: Parameters<(typeof client)['sip-rules']>[0]) {
  return ['sip-rules', '/sip-rules/{sipRuleId}', params] as const
}

export function getSipRulesSipRuleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-rules']>[0],
  options?: Parameters<ReturnType<(typeof client)['sip-rules']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSipRulesSipRuleIdQueryKey>
  >({
    queryKey: getSipRulesSipRuleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sip-rules'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSipRulesSipRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-rules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSipRulesSipRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sip-rules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSipRulesSipRuleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSipRulesSipRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-rules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSipRulesSipRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sip-rules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSipRulesSipRuleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSipRulesSipRuleIdMutationKey() {
  return ['sip-rules', '/sip-rules/{sipRuleId}', 'PUT'] as const
}

export function getPutSipRulesSipRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sip-rules']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['sip-rules']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['sip-rules']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSipRulesSipRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sip-rules'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSipRulesSipRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sip-rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['sip-rules']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['sip-rules']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSipRulesSipRuleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSipRulesSipRuleIdMutationKey() {
  return ['sip-rules', '/sip-rules/{sipRuleId}', 'DELETE'] as const
}

export function getDeleteSipRulesSipRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sip-rules']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['sip-rules']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['sip-rules']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSipRulesSipRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sip-rules'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSipRulesSipRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sip-rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['sip-rules']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['sip-rules']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSipRulesSipRuleIdMutationOptions<TError, TOnMutateResult>(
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

export function getVoiceConnectorsVoiceConnectorIdQueryKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}', params] as const
}

export function getVoiceConnectorsVoiceConnectorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVoiceConnectorsVoiceConnectorIdQueryKey>
  >({
    queryKey: getVoiceConnectorsVoiceConnectorIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['voice-connectors'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVoiceConnectorsVoiceConnectorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVoiceConnectorsVoiceConnectorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVoiceConnectorsVoiceConnectorIdMutationKey() {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}', 'PUT'] as const
}

export function getPutVoiceConnectorsVoiceConnectorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['voice-connectors']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVoiceConnectorsVoiceConnectorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVoiceConnectorsVoiceConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['voice-connectors']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVoiceConnectorsVoiceConnectorIdMutationOptions<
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

export function getDeleteVoiceConnectorsVoiceConnectorIdMutationKey() {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}', 'DELETE'] as const
}

export function getDeleteVoiceConnectorsVoiceConnectorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['voice-connectors']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVoiceConnectorsVoiceConnectorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVoiceConnectorsVoiceConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['voice-connectors']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVoiceConnectorsVoiceConnectorIdMutationOptions<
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

export function getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationQueryKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/emergency-calling-configuration',
    params,
  ] as const
}

export function getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationQueryKey>
  >({
    queryKey: getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['voice-connectors'](params)[
        'emergency-calling-configuration'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['voice-connectors']
              >['emergency-calling-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['voice-connectors']
              >['emergency-calling-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationMutationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/emergency-calling-configuration',
    'PUT',
  ] as const
}

export function getPutVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params)[
        'emergency-calling-configuration'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['voice-connectors']
              >['emergency-calling-configuration']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['voice-connectors']
            >['emergency-calling-configuration']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['voice-connectors']
            >['emergency-calling-configuration']['put']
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
  const mutationDefaults =
    getPutVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationMutationOptions<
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

export function getDeleteVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationMutationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/emergency-calling-configuration',
    'DELETE',
  ] as const
}

export function getDeleteVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['voice-connectors']
          >['emergency-calling-configuration']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params)[
        'emergency-calling-configuration'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['voice-connectors']
              >['emergency-calling-configuration']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client)['voice-connectors']
            >['emergency-calling-configuration']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['voice-connectors']
            >['emergency-calling-configuration']['delete']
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
  const mutationDefaults =
    getDeleteVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationMutationOptions<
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

export function getVoiceConnectorGroupsVoiceConnectorGroupIdQueryKey(
  params: Parameters<(typeof client)['voice-connector-groups']>[0],
) {
  return [
    'voice-connector-groups',
    '/voice-connector-groups/{voiceConnectorGroupId}',
    params,
  ] as const
}

export function getVoiceConnectorGroupsVoiceConnectorGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connector-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVoiceConnectorGroupsVoiceConnectorGroupIdQueryKey>
  >({
    queryKey: getVoiceConnectorGroupsVoiceConnectorGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['voice-connector-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVoiceConnectorGroupsVoiceConnectorGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connector-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorGroupsVoiceConnectorGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVoiceConnectorGroupsVoiceConnectorGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVoiceConnectorGroupsVoiceConnectorGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connector-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorGroupsVoiceConnectorGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVoiceConnectorGroupsVoiceConnectorGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVoiceConnectorGroupsVoiceConnectorGroupIdMutationKey() {
  return [
    'voice-connector-groups',
    '/voice-connector-groups/{voiceConnectorGroupId}',
    'PUT',
  ] as const
}

export function getPutVoiceConnectorGroupsVoiceConnectorGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connector-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVoiceConnectorGroupsVoiceConnectorGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connector-groups'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVoiceConnectorGroupsVoiceConnectorGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connector-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVoiceConnectorGroupsVoiceConnectorGroupIdMutationOptions<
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

export function getDeleteVoiceConnectorGroupsVoiceConnectorGroupIdMutationKey() {
  return [
    'voice-connector-groups',
    '/voice-connector-groups/{voiceConnectorGroupId}',
    'DELETE',
  ] as const
}

export function getDeleteVoiceConnectorGroupsVoiceConnectorGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connector-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVoiceConnectorGroupsVoiceConnectorGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connector-groups'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVoiceConnectorGroupsVoiceConnectorGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connector-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVoiceConnectorGroupsVoiceConnectorGroupIdMutationOptions<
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

export function getVoiceConnectorsVoiceConnectorIdOriginationQueryKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}/origination', params] as const
}

export function getVoiceConnectorsVoiceConnectorIdOriginationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVoiceConnectorsVoiceConnectorIdOriginationQueryKey>
  >({
    queryKey: getVoiceConnectorsVoiceConnectorIdOriginationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['voice-connectors'](params).origination.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVoiceConnectorsVoiceConnectorIdOrigination<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdOriginationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdOriginationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVoiceConnectorsVoiceConnectorIdOrigination<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdOriginationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdOriginationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVoiceConnectorsVoiceConnectorIdOriginationMutationKey() {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}/origination', 'PUT'] as const
}

export function getPutVoiceConnectorsVoiceConnectorIdOriginationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['voice-connectors']>['origination']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['origination']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVoiceConnectorsVoiceConnectorIdOriginationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params).origination.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutVoiceConnectorsVoiceConnectorIdOrigination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['voice-connectors']>['origination']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['origination']['put']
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
  const mutationDefaults = getPutVoiceConnectorsVoiceConnectorIdOriginationMutationOptions<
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

export function getDeleteVoiceConnectorsVoiceConnectorIdOriginationMutationKey() {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}/origination', 'DELETE'] as const
}

export function getDeleteVoiceConnectorsVoiceConnectorIdOriginationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['voice-connectors']>['origination']['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['origination']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVoiceConnectorsVoiceConnectorIdOriginationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params).origination.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVoiceConnectorsVoiceConnectorIdOrigination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['origination']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['origination']['delete']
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
  const mutationDefaults = getDeleteVoiceConnectorsVoiceConnectorIdOriginationMutationOptions<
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

export function getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyQueryKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/programmable-numbers/proxy',
    params,
  ] as const
}

export function getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyQueryKey>
  >({
    queryKey: getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['voice-connectors'](params)[
        'programmable-numbers'
      ].proxy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['voice-connectors']
              >['programmable-numbers']['proxy']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['voice-connectors']
              >['programmable-numbers']['proxy']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyMutationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/programmable-numbers/proxy',
    'PUT',
  ] as const
}

export function getPutVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params)[
        'programmable-numbers'
      ].proxy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['voice-connectors']
              >['programmable-numbers']['proxy']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['put']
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
  const mutationDefaults =
    getPutVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyMutationOptions<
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

export function getDeleteVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyMutationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/programmable-numbers/proxy',
    'DELETE',
  ] as const
}

export function getDeleteVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params)[
        'programmable-numbers'
      ].proxy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['voice-connectors']
              >['programmable-numbers']['proxy']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client)['voice-connectors']
            >['programmable-numbers']['proxy']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['voice-connectors']
            >['programmable-numbers']['proxy']['delete']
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
  const mutationDefaults =
    getDeleteVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyMutationOptions<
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

export function getVoiceConnectorsVoiceConnectorIdStreamingConfigurationQueryKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/streaming-configuration',
    params,
  ] as const
}

export function getVoiceConnectorsVoiceConnectorIdStreamingConfigurationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVoiceConnectorsVoiceConnectorIdStreamingConfigurationQueryKey>
  >({
    queryKey: getVoiceConnectorsVoiceConnectorIdStreamingConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['voice-connectors'](params)[
        'streaming-configuration'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVoiceConnectorsVoiceConnectorIdStreamingConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdStreamingConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdStreamingConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVoiceConnectorsVoiceConnectorIdStreamingConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdStreamingConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdStreamingConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVoiceConnectorsVoiceConnectorIdStreamingConfigurationMutationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/streaming-configuration',
    'PUT',
  ] as const
}

export function getPutVoiceConnectorsVoiceConnectorIdStreamingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVoiceConnectorsVoiceConnectorIdStreamingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params)[
        'streaming-configuration'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVoiceConnectorsVoiceConnectorIdStreamingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']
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
  const mutationDefaults =
    getPutVoiceConnectorsVoiceConnectorIdStreamingConfigurationMutationOptions<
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

export function getDeleteVoiceConnectorsVoiceConnectorIdStreamingConfigurationMutationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/streaming-configuration',
    'DELETE',
  ] as const
}

export function getDeleteVoiceConnectorsVoiceConnectorIdStreamingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVoiceConnectorsVoiceConnectorIdStreamingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params)[
        'streaming-configuration'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVoiceConnectorsVoiceConnectorIdStreamingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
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
  const mutationDefaults =
    getDeleteVoiceConnectorsVoiceConnectorIdStreamingConfigurationMutationOptions<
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

export function getVoiceConnectorsVoiceConnectorIdTerminationQueryKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}/termination', params] as const
}

export function getVoiceConnectorsVoiceConnectorIdTerminationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVoiceConnectorsVoiceConnectorIdTerminationQueryKey>
  >({
    queryKey: getVoiceConnectorsVoiceConnectorIdTerminationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['voice-connectors'](params).termination.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVoiceConnectorsVoiceConnectorIdTermination<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdTerminationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdTerminationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVoiceConnectorsVoiceConnectorIdTermination<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdTerminationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdTerminationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVoiceConnectorsVoiceConnectorIdTerminationMutationKey() {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}/termination', 'PUT'] as const
}

export function getPutVoiceConnectorsVoiceConnectorIdTerminationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['voice-connectors']>['termination']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['termination']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVoiceConnectorsVoiceConnectorIdTerminationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params).termination.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutVoiceConnectorsVoiceConnectorIdTermination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['voice-connectors']>['termination']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['termination']['put']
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
  const mutationDefaults = getPutVoiceConnectorsVoiceConnectorIdTerminationMutationOptions<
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

export function getDeleteVoiceConnectorsVoiceConnectorIdTerminationMutationKey() {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}/termination', 'DELETE'] as const
}

export function getDeleteVoiceConnectorsVoiceConnectorIdTerminationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['voice-connectors']>['termination']['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['termination']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVoiceConnectorsVoiceConnectorIdTerminationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params).termination.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVoiceConnectorsVoiceConnectorIdTermination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['termination']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['termination']['delete']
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
  const mutationDefaults = getDeleteVoiceConnectorsVoiceConnectorIdTerminationMutationOptions<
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

export function getPostVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationDeleteMutationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/termination/credentials#operation=delete',
    'POST',
  ] as const
}

export function getPostVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['voice-connectors']
        >['termination']['credentials#operation=delete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['voice-connectors']
          >['termination']['credentials#operation=delete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client)['voice-connectors']
        >['termination']['credentials#operation=delete']['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client)['voice-connectors']
        >['termination']['credentials#operation=delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params).termination[
        'credentials#operation=delete'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationDelete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['voice-connectors']
        >['termination']['credentials#operation=delete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['voice-connectors']
              >['termination']['credentials#operation=delete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['voice-connectors']
            >['termination']['credentials#operation=delete']['post']
          >[0]
          options: Parameters<
            ReturnType<
              (typeof client)['voice-connectors']
            >['termination']['credentials#operation=delete']['post']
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
  const mutationDefaults =
    getPostVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationDeleteMutationOptions<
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

export function getAccountsAccountIdSettingsQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{accountId}/settings', params] as const
}

export function getAccountsAccountIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdSettingsQueryKey>
  >({
    queryKey: getAccountsAccountIdSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAccountIdSettingsMutationKey() {
  return ['accounts', '/accounts/{accountId}/settings', 'PUT'] as const
}

export function getPutAccountsAccountIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAccountIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['settings']['put']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['settings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsAccountIdSettingsMutationOptions<TError, TOnMutateResult>(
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

export function getAppInstancesAppInstanceArnRetentionSettingsQueryKey(
  params: Parameters<(typeof client)['app-instances']>[0],
) {
  return ['app-instances', '/app-instances/{appInstanceArn}/retention-settings', params] as const
}

export function getAppInstancesAppInstanceArnRetentionSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['app-instances']>['retention-settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppInstancesAppInstanceArnRetentionSettingsQueryKey>
  >({
    queryKey: getAppInstancesAppInstanceArnRetentionSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['app-instances'](params)['retention-settings'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppInstancesAppInstanceArnRetentionSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstancesAppInstanceArnRetentionSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['app-instances']>['retention-settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppInstancesAppInstanceArnRetentionSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppInstancesAppInstanceArnRetentionSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstancesAppInstanceArnRetentionSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['app-instances']>['retention-settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppInstancesAppInstanceArnRetentionSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppInstancesAppInstanceArnRetentionSettingsMutationKey() {
  return ['app-instances', '/app-instances/{appInstanceArn}/retention-settings', 'PUT'] as const
}

export function getPutAppInstancesAppInstanceArnRetentionSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['app-instances']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['app-instances']>['retention-settings']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['app-instances']>['retention-settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppInstancesAppInstanceArnRetentionSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['app-instances'](params)['retention-settings'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutAppInstancesAppInstanceArnRetentionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['app-instances']>['retention-settings']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['app-instances']>['retention-settings']['put']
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
  const mutationDefaults = getPutAppInstancesAppInstanceArnRetentionSettingsMutationOptions<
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

export function getAccountsAccountIdBotsBotIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
) {
  return ['accounts', '/accounts/{accountId}/bots/{botId}', params, params2] as const
}

export function getAccountsAccountIdBotsBotIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdBotsBotIdQueryKey>
  >({
    queryKey: getAccountsAccountIdBotsBotIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .bots(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdBotsBotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdBotsBotIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdBotsBotIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdBotsBotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdBotsBotIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdBotsBotIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdBotsBotIdMutationKey() {
  return ['accounts', '/accounts/{accountId}/bots/{botId}', 'POST'] as const
}

export function getPostAccountsAccountIdBotsBotIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdBotsBotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).bots(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdBotsBotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdBotsBotIdMutationOptions<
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

export function getSettingsQueryKey() {
  return ['settings', '/settings'] as const
}

export function getSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsQueryKey>
  >({
    queryKey: getSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettings<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettings<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSettingsMutationKey() {
  return ['settings', '/settings', 'PUT'] as const
}

export function getPutSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.put>[0]
      options?: Parameters<typeof client.settings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.settings.put>[0]
          options?: Parameters<typeof client.settings.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEndpointsMessagingSessionQueryKey() {
  return ['endpoints', '/endpoints/messaging-session'] as const
}

export function getEndpointsMessagingSessionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.endpoints)['messaging-session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.endpoints)['messaging-session']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.endpoints)['messaging-session']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.endpoints)['messaging-session']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointsMessagingSessionQueryKey>
  >({
    queryKey: getEndpointsMessagingSessionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.endpoints['messaging-session'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEndpointsMessagingSession<
  TData = Extract<
    Awaited<ReturnType<(typeof client.endpoints)['messaging-session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.endpoints)['messaging-session']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.endpoints)['messaging-session']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEndpointsMessagingSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.endpoints)['messaging-session']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEndpointsMessagingSessionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEndpointsMessagingSession<
  TData = Extract<
    Awaited<ReturnType<(typeof client.endpoints)['messaging-session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.endpoints)['messaging-session']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.endpoints)['messaging-session']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEndpointsMessagingSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.endpoints)['messaging-session']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEndpointsMessagingSessionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPhoneNumberOrdersPhoneNumberOrderIdQueryKey(
  params: Parameters<(typeof client)['phone-number-orders']>[0],
) {
  return ['phone-number-orders', '/phone-number-orders/{phoneNumberOrderId}', params] as const
}

export function getPhoneNumberOrdersPhoneNumberOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number-orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number-orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number-orders']>[0],
  options?: Parameters<ReturnType<(typeof client)['phone-number-orders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['phone-number-orders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumberOrdersPhoneNumberOrderIdQueryKey>
  >({
    queryKey: getPhoneNumberOrdersPhoneNumberOrderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['phone-number-orders'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePhoneNumberOrdersPhoneNumberOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number-orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number-orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number-orders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-number-orders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumberOrdersPhoneNumberOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['phone-number-orders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPhoneNumberOrdersPhoneNumberOrderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePhoneNumberOrdersPhoneNumberOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number-orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number-orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number-orders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-number-orders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumberOrdersPhoneNumberOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['phone-number-orders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPhoneNumberOrdersPhoneNumberOrderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSettingsPhoneNumberQueryKey() {
  return ['settings', '/settings/phone-number'] as const
}

export function getSettingsPhoneNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['phone-number']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['phone-number']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.settings)['phone-number']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['phone-number']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsPhoneNumberQueryKey>
  >({
    queryKey: getSettingsPhoneNumberQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings['phone-number'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['phone-number']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['phone-number']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.settings)['phone-number']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsPhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings)['phone-number']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsPhoneNumberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsPhoneNumber<
  TData = Extract<
    Awaited<ReturnType<(typeof client.settings)['phone-number']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['phone-number']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.settings)['phone-number']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsPhoneNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.settings)['phone-number']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsPhoneNumberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSettingsPhoneNumberMutationKey() {
  return ['settings', '/settings/phone-number', 'PUT'] as const
}

export function getPutSettingsPhoneNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['phone-number']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['phone-number']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.settings)['phone-number']['put']>[0]
      options?: Parameters<(typeof client.settings)['phone-number']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSettingsPhoneNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings['phone-number'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSettingsPhoneNumber<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['phone-number']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.settings)['phone-number']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.settings)['phone-number']['put']>[0]
          options?: Parameters<(typeof client.settings)['phone-number']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSettingsPhoneNumberMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountsAccountIdRetentionSettingsQueryKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{accountId}/retention-settings', params] as const
}

export function getAccountsAccountIdRetentionSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['retention-settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdRetentionSettingsQueryKey>
  >({
    queryKey: getAccountsAccountIdRetentionSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        ['retention-settings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdRetentionSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdRetentionSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['retention-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdRetentionSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdRetentionSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdRetentionSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['retention-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdRetentionSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAccountIdRetentionSettingsMutationKey() {
  return ['accounts', '/accounts/{accountId}/retention-settings', 'PUT'] as const
}

export function getPutAccountsAccountIdRetentionSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['retention-settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['retention-settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountIdRetentionSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params)['retention-settings'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAccountIdRetentionSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['retention-settings']['put']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['retention-settings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsAccountIdRetentionSettingsMutationOptions<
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

export function getSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationQueryKey(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
) {
  return [
    'sip-media-applications',
    '/sip-media-applications/{sipMediaApplicationId}/logging-configuration',
    params,
  ] as const
}

export function getSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationQueryKey>
  >({
    queryKey: getSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['sip-media-applications'](params)[
        'logging-configuration'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationMutationKey() {
  return [
    'sip-media-applications',
    '/sip-media-applications/{sipMediaApplicationId}/logging-configuration',
    'PUT',
  ] as const
}

export function getPutSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['sip-media-applications']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sip-media-applications'](params)[
        'logging-configuration'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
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
  const mutationDefaults =
    getPutSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationMutationOptions<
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

export function getAccountsAccountIdUsersUserIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
) {
  return ['accounts', '/accounts/{accountId}/users/{userId}', params, params2] as const
}

export function getAccountsAccountIdUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdUsersUserIdQueryKey>
  >({
    queryKey: getAccountsAccountIdUsersUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .users(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdUsersUserIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdUsersUserIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdUsersUserIdMutationKey() {
  return ['accounts', '/accounts/{accountId}/users/{userId}', 'POST'] as const
}

export function getPostAccountsAccountIdUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).users(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdUsersUserIdMutationOptions<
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

export function getAccountsAccountIdUsersUserIdSettingsQueryKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
) {
  return ['accounts', '/accounts/{accountId}/users/{userId}/settings', params, params2] as const
}

export function getAccountsAccountIdUsersUserIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdUsersUserIdSettingsQueryKey>
  >({
    queryKey: getAccountsAccountIdUsersUserIdSettingsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .users(params2)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountIdUsersUserIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdUsersUserIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountsAccountIdUsersUserIdSettingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountsAccountIdUsersUserIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdUsersUserIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountsAccountIdUsersUserIdSettingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountsAccountIdUsersUserIdSettingsMutationKey() {
  return ['accounts', '/accounts/{accountId}/users/{userId}/settings', 'PUT'] as const
}

export function getPutAccountsAccountIdUsersUserIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountIdUsersUserIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        .users(params2)
        .settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAccountIdUsersUserIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']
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
  const mutationDefaults = getPutAccountsAccountIdUsersUserIdSettingsMutationOptions<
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

export function getVoiceConnectorsVoiceConnectorIdLoggingConfigurationQueryKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/logging-configuration',
    params,
  ] as const
}

export function getVoiceConnectorsVoiceConnectorIdLoggingConfigurationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVoiceConnectorsVoiceConnectorIdLoggingConfigurationQueryKey>
  >({
    queryKey: getVoiceConnectorsVoiceConnectorIdLoggingConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['voice-connectors'](params)['logging-configuration'].get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useVoiceConnectorsVoiceConnectorIdLoggingConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdLoggingConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdLoggingConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVoiceConnectorsVoiceConnectorIdLoggingConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdLoggingConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdLoggingConfigurationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVoiceConnectorsVoiceConnectorIdLoggingConfigurationMutationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/logging-configuration',
    'PUT',
  ] as const
}

export function getPutVoiceConnectorsVoiceConnectorIdLoggingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVoiceConnectorsVoiceConnectorIdLoggingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params)['logging-configuration'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutVoiceConnectorsVoiceConnectorIdLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']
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
  const mutationDefaults = getPutVoiceConnectorsVoiceConnectorIdLoggingConfigurationMutationOptions<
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

export function getVoiceConnectorsVoiceConnectorIdTerminationHealthQueryKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/termination/health',
    params,
  ] as const
}

export function getVoiceConnectorsVoiceConnectorIdTerminationHealthQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVoiceConnectorsVoiceConnectorIdTerminationHealthQueryKey>
  >({
    queryKey: getVoiceConnectorsVoiceConnectorIdTerminationHealthQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['voice-connectors'](params).termination.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVoiceConnectorsVoiceConnectorIdTerminationHealth<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdTerminationHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdTerminationHealthQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVoiceConnectorsVoiceConnectorIdTerminationHealth<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdTerminationHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdTerminationHealthQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountsAccountIdUsersOperationAddMutationKey() {
  return ['accounts', '/accounts/{accountId}/users#operation=add', 'POST'] as const
}

export function getPostAccountsAccountIdUsersOperationAddMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users#operation=add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['users#operation=add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['users#operation=add']['post']>[0]
      options: Parameters<ReturnType<typeof client.accounts>['users#operation=add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsAccountIdUsersOperationAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .accounts(params)
        ['users#operation=add'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsAccountIdUsersOperationAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users#operation=add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['users#operation=add']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['users#operation=add']['post']>[0]
          options: Parameters<ReturnType<typeof client.accounts>['users#operation=add']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsAccountIdUsersOperationAddMutationOptions<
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

export function getAppInstanceUsersAppInstanceArnQueryKey(
  options: Parameters<(typeof client)['app-instance-users#app-instance-arn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'app-instance-users#app-instance-arn',
    '/app-instance-users#app-instance-arn',
    keyArgs,
  ] as const
}

export function getAppInstanceUsersAppInstanceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['app-instance-users#app-instance-arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['app-instance-users#app-instance-arn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['app-instance-users#app-instance-arn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['app-instance-users#app-instance-arn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppInstanceUsersAppInstanceArnQueryKey>
  >({
    queryKey: getAppInstanceUsersAppInstanceArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['app-instance-users#app-instance-arn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppInstanceUsersAppInstanceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['app-instance-users#app-instance-arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['app-instance-users#app-instance-arn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['app-instance-users#app-instance-arn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstanceUsersAppInstanceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['app-instance-users#app-instance-arn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppInstanceUsersAppInstanceArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppInstanceUsersAppInstanceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['app-instance-users#app-instance-arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['app-instance-users#app-instance-arn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['app-instance-users#app-instance-arn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppInstanceUsersAppInstanceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['app-instance-users#app-instance-arn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppInstanceUsersAppInstanceArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMeetingsMeetingIdAttendeesAttendeeIdTagsQueryKey(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
) {
  return ['meetings', '/meetings/{meetingId}/attendees/{attendeeId}/tags', params, params2] as const
}

export function getMeetingsMeetingIdAttendeesAttendeeIdTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsMeetingIdAttendeesAttendeeIdTagsQueryKey>
  >({
    queryKey: getMeetingsMeetingIdAttendeesAttendeeIdTagsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .attendees(params2)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMeetingsMeetingIdAttendeesAttendeeIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdAttendeesAttendeeIdTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMeetingsMeetingIdAttendeesAttendeeIdTagsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMeetingsMeetingIdAttendeesAttendeeIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdAttendeesAttendeeIdTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMeetingsMeetingIdAttendeesAttendeeIdTagsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChannelsScopeAppInstanceUserMembershipsQueryKey(
  options: Parameters<(typeof client)['channels#scope=app-instance-user-memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'channels#scope=app-instance-user-memberships',
    '/channels#scope=app-instance-user-memberships',
    keyArgs,
  ] as const
}

export function getChannelsScopeAppInstanceUserMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['channels#scope=app-instance-user-memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['channels#scope=app-instance-user-memberships']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['channels#scope=app-instance-user-memberships']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['channels#scope=app-instance-user-memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsScopeAppInstanceUserMembershipsQueryKey>
  >({
    queryKey: getChannelsScopeAppInstanceUserMembershipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['channels#scope=app-instance-user-memberships'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsScopeAppInstanceUserMemberships<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['channels#scope=app-instance-user-memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['channels#scope=app-instance-user-memberships']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['channels#scope=app-instance-user-memberships']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsScopeAppInstanceUserMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['channels#scope=app-instance-user-memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getChannelsScopeAppInstanceUserMembershipsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsScopeAppInstanceUserMemberships<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['channels#scope=app-instance-user-memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['channels#scope=app-instance-user-memberships']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['channels#scope=app-instance-user-memberships']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsScopeAppInstanceUserMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['channels#scope=app-instance-user-memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getChannelsScopeAppInstanceUserMembershipsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getChannelsChannelArnMessagesQueryKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channelArn}/messages', params, keyArgs] as const
}

export function getChannelsChannelArnMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsChannelArnMessagesQueryKey>
  >({
    queryKey: getChannelsChannelArnMessagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channels(params)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsChannelArnMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChannelsChannelArnMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsChannelArnMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsChannelArnMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channels>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChannelsChannelArnMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostChannelsChannelArnMessagesMutationKey() {
  return ['channels', '/channels/{channelArn}/messages', 'POST'] as const
}

export function getPostChannelsChannelArnMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.channels>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsChannelArnMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsChannelArnMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.channels>['messages']['post']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['messages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsChannelArnMessagesMutationOptions<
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

export function getChannelsAppInstanceArnQueryKey(
  options: Parameters<(typeof client)['channels#app-instance-arn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels#app-instance-arn', '/channels#app-instance-arn', keyArgs] as const
}

export function getChannelsAppInstanceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['channels#app-instance-arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['channels#app-instance-arn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['channels#app-instance-arn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['channels#app-instance-arn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsAppInstanceArnQueryKey>
  >({
    queryKey: getChannelsAppInstanceArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['channels#app-instance-arn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsAppInstanceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['channels#app-instance-arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['channels#app-instance-arn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['channels#app-instance-arn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsAppInstanceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['channels#app-instance-arn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getChannelsAppInstanceArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChannelsAppInstanceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['channels#app-instance-arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['channels#app-instance-arn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['channels#app-instance-arn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsAppInstanceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['channels#app-instance-arn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getChannelsAppInstanceArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChannelsScopeAppInstanceUserModeratedChannelsQueryKey(
  options: Parameters<
    (typeof client)['channels#scope=app-instance-user-moderated-channels']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'channels#scope=app-instance-user-moderated-channels',
    '/channels#scope=app-instance-user-moderated-channels',
    keyArgs,
  ] as const
}

export function getChannelsScopeAppInstanceUserModeratedChannelsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['channels#scope=app-instance-user-moderated-channels']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['channels#scope=app-instance-user-moderated-channels']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['channels#scope=app-instance-user-moderated-channels']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['channels#scope=app-instance-user-moderated-channels']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsScopeAppInstanceUserModeratedChannelsQueryKey>
  >({
    queryKey: getChannelsScopeAppInstanceUserModeratedChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client[
        'channels#scope=app-instance-user-moderated-channels'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChannelsScopeAppInstanceUserModeratedChannels<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['channels#scope=app-instance-user-moderated-channels']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['channels#scope=app-instance-user-moderated-channels']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['channels#scope=app-instance-user-moderated-channels']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsScopeAppInstanceUserModeratedChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['channels#scope=app-instance-user-moderated-channels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getChannelsScopeAppInstanceUserModeratedChannelsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChannelsScopeAppInstanceUserModeratedChannels<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['channels#scope=app-instance-user-moderated-channels']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['channels#scope=app-instance-user-moderated-channels']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['channels#scope=app-instance-user-moderated-channels']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsScopeAppInstanceUserModeratedChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['channels#scope=app-instance-user-moderated-channels']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getChannelsScopeAppInstanceUserModeratedChannelsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMeetingsMeetingIdTagsQueryKey(params: Parameters<typeof client.meetings>[0]) {
  return ['meetings', '/meetings/{meetingId}/tags', params] as const
}

export function getMeetingsMeetingIdTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeetingsMeetingIdTagsQueryKey>
  >({
    queryKey: getMeetingsMeetingIdTagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .meetings(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMeetingsMeetingIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMeetingsMeetingIdTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMeetingsMeetingIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeetingsMeetingIdTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meetings>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMeetingsMeetingIdTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPhoneNumbersQueryKey(
  options?: Parameters<(typeof client)['phone-numbers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone-numbers', '/phone-numbers', keyArgs] as const
}

export function getPhoneNumbersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['phone-numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-numbers']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['phone-numbers']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['phone-numbers']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersQueryKey>
  >({
    queryKey: getPhoneNumbersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['phone-numbers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['phone-numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-numbers']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-numbers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['phone-numbers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPhoneNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['phone-numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-numbers']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-numbers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['phone-numbers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPhoneNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPhoneNumberCountriesProductTypeQueryKey(
  options: Parameters<(typeof client)['phone-number-countries#product-type']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'phone-number-countries#product-type',
    '/phone-number-countries#product-type',
    keyArgs,
  ] as const
}

export function getPhoneNumberCountriesProductTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['phone-number-countries#product-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number-countries#product-type']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['phone-number-countries#product-type']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-number-countries#product-type']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumberCountriesProductTypeQueryKey>
  >({
    queryKey: getPhoneNumberCountriesProductTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['phone-number-countries#product-type'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePhoneNumberCountriesProductType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['phone-number-countries#product-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number-countries#product-type']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-number-countries#product-type']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumberCountriesProductTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['phone-number-countries#product-type']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPhoneNumberCountriesProductTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePhoneNumberCountriesProductType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['phone-number-countries#product-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number-countries#product-type']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-number-countries#product-type']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumberCountriesProductTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['phone-number-countries#product-type']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPhoneNumberCountriesProductTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagsArnQueryKey(options: Parameters<(typeof client)['tags#arn']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags#arn', '/tags#arn', keyArgs] as const
}

export function getTagsArnQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['tags#arn']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#arn']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['tags#arn']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['tags#arn']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsArnQueryKey>
  >({
    queryKey: getTagsArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['tags#arn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTagsArn<
  TData = Extract<Awaited<ReturnType<(typeof client)['tags#arn']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#arn']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['tags#arn']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['tags#arn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTagsArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsArn<
  TData = Extract<Awaited<ReturnType<(typeof client)['tags#arn']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#arn']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['tags#arn']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['tags#arn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTagsArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVoiceConnectorsVoiceConnectorIdTerminationCredentialsQueryKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/termination/credentials',
    params,
  ] as const
}

export function getVoiceConnectorsVoiceConnectorIdTerminationCredentialsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVoiceConnectorsVoiceConnectorIdTerminationCredentialsQueryKey>
  >({
    queryKey: getVoiceConnectorsVoiceConnectorIdTerminationCredentialsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['voice-connectors'](params).termination.credentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVoiceConnectorsVoiceConnectorIdTerminationCredentials<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdTerminationCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdTerminationCredentialsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVoiceConnectorsVoiceConnectorIdTerminationCredentials<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVoiceConnectorsVoiceConnectorIdTerminationCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVoiceConnectorsVoiceConnectorIdTerminationCredentialsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationPutMutationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/termination/credentials#operation=put',
    'POST',
  ] as const
}

export function getPostVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationPutMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['voice-connectors']
        >['termination']['credentials#operation=put']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['voice-connectors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['voice-connectors']
          >['termination']['credentials#operation=put']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client)['voice-connectors']
        >['termination']['credentials#operation=put']['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client)['voice-connectors']
        >['termination']['credentials#operation=put']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationPutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['voice-connectors'](params).termination[
        'credentials#operation=put'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationPut<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['voice-connectors']
        >['termination']['credentials#operation=put']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['voice-connectors']
              >['termination']['credentials#operation=put']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['voice-connectors']
            >['termination']['credentials#operation=put']['post']
          >[0]
          options: Parameters<
            ReturnType<
              (typeof client)['voice-connectors']
            >['termination']['credentials#operation=put']['post']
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
  const mutationDefaults =
    getPostVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationPutMutationOptions<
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

export function getSearchTypePhoneNumbersQueryKey(
  options: Parameters<(typeof client)['search#type=phone-numbers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search#type=phone-numbers', '/search#type=phone-numbers', keyArgs] as const
}

export function getSearchTypePhoneNumbersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['search#type=phone-numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['search#type=phone-numbers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['search#type=phone-numbers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['search#type=phone-numbers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchTypePhoneNumbersQueryKey>
  >({
    queryKey: getSearchTypePhoneNumbersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['search#type=phone-numbers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearchTypePhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['search#type=phone-numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['search#type=phone-numbers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['search#type=phone-numbers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchTypePhoneNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['search#type=phone-numbers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchTypePhoneNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchTypePhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['search#type=phone-numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['search#type=phone-numbers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['search#type=phone-numbers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchTypePhoneNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['search#type=phone-numbers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchTypePhoneNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMeetingsMeetingIdTranscriptionOperationStartMutationKey() {
  return ['meetings', '/meetings/{meetingId}/transcription#operation=start', 'POST'] as const
}

export function getPostMeetingsMeetingIdTranscriptionOperationStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['transcription#operation=start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.meetings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.meetings>['transcription#operation=start']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.meetings>['transcription#operation=start']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.meetings>['transcription#operation=start']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeetingsMeetingIdTranscriptionOperationStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(params)
        ['transcription#operation=start'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeetingsMeetingIdTranscriptionOperationStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['transcription#operation=start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.meetings>['transcription#operation=start']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.meetings>['transcription#operation=start']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.meetings>['transcription#operation=start']['post']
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
  const mutationDefaults = getPostMeetingsMeetingIdTranscriptionOperationStartMutationOptions<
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

export function getPostMeetingsMeetingIdTranscriptionOperationStopMutationKey() {
  return ['meetings', '/meetings/{meetingId}/transcription#operation=stop', 'POST'] as const
}

export function getPostMeetingsMeetingIdTranscriptionOperationStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['transcription#operation=stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.meetings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.meetings>['transcription#operation=stop']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.meetings>['transcription#operation=stop']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.meetings>['transcription#operation=stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeetingsMeetingIdTranscriptionOperationStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(params)
        ['transcription#operation=stop'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeetingsMeetingIdTranscriptionOperationStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['transcription#operation=stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.meetings>['transcription#operation=stop']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.meetings>['transcription#operation=stop']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.meetings>['transcription#operation=stop']['post']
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
  const mutationDefaults = getPostMeetingsMeetingIdTranscriptionOperationStopMutationOptions<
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

export function getPostMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAddMutationKey() {
  return [
    'meetings',
    '/meetings/{meetingId}/attendees/{attendeeId}/tags#operation=add',
    'POST',
  ] as const
}

export function getPostMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags#operation=add']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags#operation=add']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags#operation=add']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags#operation=add']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(params)
        .attendees(params2)
        ['tags#operation=add'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAdd<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags#operation=add']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.meetings>['attendees']
              >['tags#operation=add']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.meetings>['attendees']
            >['tags#operation=add']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<typeof client.meetings>['attendees']
            >['tags#operation=add']['post']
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
  const mutationDefaults =
    getPostMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAddMutationOptions<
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

export function getPostMeetingsMeetingIdTagsOperationAddMutationKey() {
  return ['meetings', '/meetings/{meetingId}/tags#operation=add', 'POST'] as const
}

export function getPostMeetingsMeetingIdTagsOperationAddMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['tags#operation=add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.meetings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['tags#operation=add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['tags#operation=add']['post']>[0]
      options: Parameters<ReturnType<typeof client.meetings>['tags#operation=add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeetingsMeetingIdTagsOperationAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(params)
        ['tags#operation=add'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeetingsMeetingIdTagsOperationAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['tags#operation=add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['tags#operation=add']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.meetings>['tags#operation=add']['post']>[0]
          options: Parameters<ReturnType<typeof client.meetings>['tags#operation=add']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMeetingsMeetingIdTagsOperationAddMutationOptions<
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

export function getPostTagsOperationTagResourceMutationKey() {
  return ['tags#operation=tag-resource', '/tags#operation=tag-resource', 'POST'] as const
}

export function getPostTagsOperationTagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tags#operation=tag-resource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#operation=tag-resource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['tags#operation=tag-resource']['post']>[0]
      options: Parameters<(typeof client)['tags#operation=tag-resource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsOperationTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['tags#operation=tag-resource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsOperationTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tags#operation=tag-resource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tags#operation=tag-resource']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['tags#operation=tag-resource']['post']>[0]
          options: Parameters<(typeof client)['tags#operation=tag-resource']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsOperationTagResourceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDeleteMutationKey() {
  return [
    'meetings',
    '/meetings/{meetingId}/attendees/{attendeeId}/tags#operation=delete',
    'POST',
  ] as const
}

export function getPostMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags#operation=delete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.meetings>['attendees']
          >['tags#operation=delete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags#operation=delete']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags#operation=delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(params)
        .attendees(params2)
        ['tags#operation=delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDelete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags#operation=delete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.meetings>['attendees']
              >['tags#operation=delete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.meetings>['attendees']
            >['tags#operation=delete']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<typeof client.meetings>['attendees']
            >['tags#operation=delete']['post']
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
  const mutationDefaults =
    getPostMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDeleteMutationOptions<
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

export function getPostMeetingsMeetingIdTagsOperationDeleteMutationKey() {
  return ['meetings', '/meetings/{meetingId}/tags#operation=delete', 'POST'] as const
}

export function getPostMeetingsMeetingIdTagsOperationDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['tags#operation=delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.meetings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meetings>['tags#operation=delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meetings>['tags#operation=delete']['post']>[0]
      options: Parameters<ReturnType<typeof client.meetings>['tags#operation=delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeetingsMeetingIdTagsOperationDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .meetings(params)
        ['tags#operation=delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeetingsMeetingIdTagsOperationDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['tags#operation=delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meetings>['tags#operation=delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.meetings>['tags#operation=delete']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.meetings>['tags#operation=delete']['post']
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
  const mutationDefaults = getPostMeetingsMeetingIdTagsOperationDeleteMutationOptions<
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

export function getPostTagsOperationUntagResourceMutationKey() {
  return ['tags#operation=untag-resource', '/tags#operation=untag-resource', 'POST'] as const
}

export function getPostTagsOperationUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tags#operation=untag-resource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#operation=untag-resource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['tags#operation=untag-resource']['post']>[0]
      options: Parameters<(typeof client)['tags#operation=untag-resource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsOperationUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['tags#operation=untag-resource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsOperationUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tags#operation=untag-resource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tags#operation=untag-resource']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['tags#operation=untag-resource']['post']>[0]
          options: Parameters<(typeof client)['tags#operation=untag-resource']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsOperationUntagResourceMutationOptions<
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

export function getPutChannelsChannelArnReadMarkerMutationKey() {
  return ['channels', '/channels/{channelArn}/readMarker', 'PUT'] as const
}

export function getPutChannelsChannelArnReadMarkerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['readMarker']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.channels>['readMarker']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.channels>['readMarker']['put']>[0]
      options?: Parameters<ReturnType<typeof client.channels>['readMarker']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChannelsChannelArnReadMarkerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels(params).readMarker.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChannelsChannelArnReadMarker<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['readMarker']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.channels>['readMarker']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.channels>['readMarker']['put']>[0]
          options?: Parameters<ReturnType<typeof client.channels>['readMarker']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChannelsChannelArnReadMarkerMutationOptions<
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

export function getPostSipMediaApplicationsSipMediaApplicationIdCallsTransactionIdMutationKey() {
  return [
    'sip-media-applications',
    '/sip-media-applications/{sipMediaApplicationId}/calls/{transactionId}',
    'POST',
  ] as const
}

export function getPostSipMediaApplicationsSipMediaApplicationIdCallsTransactionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  params2: Parameters<ReturnType<(typeof client)['sip-media-applications']>['calls']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSipMediaApplicationsSipMediaApplicationIdCallsTransactionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sip-media-applications'](params)
        .calls(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSipMediaApplicationsSipMediaApplicationIdCallsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  params2: Parameters<ReturnType<(typeof client)['sip-media-applications']>['calls']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']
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
  const mutationDefaults =
    getPostSipMediaApplicationsSipMediaApplicationIdCallsTransactionIdMutationOptions<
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

export function getPostEmergencyCallingAddressMutationKey() {
  return ['emergency-calling', '/emergency-calling/address', 'POST'] as const
}

export function getPostEmergencyCallingAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['emergency-calling']['address']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['emergency-calling']['address']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['emergency-calling']['address']['post']>[0]
      options?: Parameters<(typeof client)['emergency-calling']['address']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmergencyCallingAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['emergency-calling'].address.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmergencyCallingAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['emergency-calling']['address']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['emergency-calling']['address']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['emergency-calling']['address']['post']>[0]
          options?: Parameters<(typeof client)['emergency-calling']['address']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmergencyCallingAddressMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
