import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostMeetingsMeetingIdAttendeesOperationBatchCreateKey() {
  return ['meetings', '/meetings/{meetingId}/attendees#operation=batch-create', 'POST'] as const
}

export function usePostMeetingsMeetingIdAttendeesOperationBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeetingsMeetingIdAttendeesOperationBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.meetings>['attendees#operation=batch-create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          ['attendees#operation=batch-create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelsChannelArnMembershipsOperationBatchCreateKey() {
  return ['channels', '/channels/{channelArn}/memberships#operation=batch-create', 'POST'] as const
}

export function usePostChannelsChannelArnMembershipsOperationBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelsChannelArnMembershipsOperationBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.channels>['memberships#operation=batch-create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .channels(params)
          ['memberships#operation=batch-create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreateKey() {
  return [
    'accounts',
    '/accounts/{accountId}/rooms/{roomId}/memberships#operation=batch-create',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .rooms(params2)
          ['memberships#operation=batch-create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneNumbersOperationBatchDeleteKey() {
  return [
    'phone-numbers#operation=batch-delete',
    '/phone-numbers#operation=batch-delete',
    'POST',
  ] as const
}

export function usePostPhoneNumbersOperationBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-numbers#operation=batch-delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-numbers#operation=batch-delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['phone-numbers#operation=batch-delete']['post']>[0]
      options: Parameters<(typeof client)['phone-numbers#operation=batch-delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumbersOperationBatchDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['phone-numbers#operation=batch-delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['phone-numbers#operation=batch-delete']['post']>[0]
        options: Parameters<(typeof client)['phone-numbers#operation=batch-delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['phone-numbers#operation=batch-delete']['post']>[0]
            options: Parameters<(typeof client)['phone-numbers#operation=batch-delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['phone-numbers#operation=batch-delete'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountsAccountIdUsersOperationSuspendKey() {
  return ['accounts', '/accounts/{accountId}/users#operation=suspend', 'POST'] as const
}

export function usePostAccountsAccountIdUsersOperationSuspend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['users#operation=suspend']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['users#operation=suspend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['users#operation=suspend']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.accounts>['users#operation=suspend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdUsersOperationSuspendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['users#operation=suspend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['users#operation=suspend']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.accounts>['users#operation=suspend']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.accounts>['users#operation=suspend']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.accounts>['users#operation=suspend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          ['users#operation=suspend'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountsAccountIdUsersOperationUnsuspendKey() {
  return ['accounts', '/accounts/{accountId}/users#operation=unsuspend', 'POST'] as const
}

export function usePostAccountsAccountIdUsersOperationUnsuspend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdUsersOperationUnsuspendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.accounts>['users#operation=unsuspend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          ['users#operation=unsuspend'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneNumbersOperationBatchUpdateKey() {
  return [
    'phone-numbers#operation=batch-update',
    '/phone-numbers#operation=batch-update',
    'POST',
  ] as const
}

export function usePostPhoneNumbersOperationBatchUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-numbers#operation=batch-update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-numbers#operation=batch-update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['phone-numbers#operation=batch-update']['post']>[0]
      options: Parameters<(typeof client)['phone-numbers#operation=batch-update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumbersOperationBatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['phone-numbers#operation=batch-update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['phone-numbers#operation=batch-update']['post']>[0]
        options: Parameters<(typeof client)['phone-numbers#operation=batch-update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['phone-numbers#operation=batch-update']['post']>[0]
            options: Parameters<(typeof client)['phone-numbers#operation=batch-update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['phone-numbers#operation=batch-update'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdUsersKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/users', params, keyArgs] as const
}

export function useGetAccountsAccountIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsAccountIdUsersKey() {
  return ['accounts', '/accounts/{accountId}/users', 'POST'] as const
}

export function usePostAccountsAccountIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['users']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['users']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['users']['post']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['users']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsKey(options?: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function useGetAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsKey() {
  return ['accounts', '/accounts', 'POST'] as const
}

export function usePostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounts.post>[0]
      options?: Parameters<typeof client.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounts.post>[0]
        options?: Parameters<typeof client.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounts.post>[0]
            options?: Parameters<typeof client.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppInstancesKey(
  options?: Parameters<(typeof client)['app-instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app-instances', '/app-instances', keyArgs] as const
}

export function useGetAppInstances<
  TError = Exclude<Awaited<ReturnType<(typeof client)['app-instances']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['app-instances']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['app-instances']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['app-instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-instances'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppInstances<
  TError = Exclude<Awaited<ReturnType<(typeof client)['app-instances']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['app-instances']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['app-instances']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['app-instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-instances'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppInstancesKey() {
  return ['app-instances', '/app-instances', 'POST'] as const
}

export function usePostAppInstances<
  TError = Exclude<Awaited<ReturnType<(typeof client)['app-instances']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['app-instances']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['app-instances']['post']>[0]
      options?: Parameters<(typeof client)['app-instances']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['app-instances']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['app-instances']['post']>[0]
        options?: Parameters<(typeof client)['app-instances']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['app-instances']['post']>[0]
            options?: Parameters<(typeof client)['app-instances']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['app-instances'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppInstancesAppInstanceArnAdminsKey(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app-instances', '/app-instances/{appInstanceArn}/admins', params, keyArgs] as const
}

export function useGetAppInstancesAppInstanceArnAdmins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstancesAppInstanceArnAdminsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-instances'](params).admins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppInstancesAppInstanceArnAdmins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstancesAppInstanceArnAdminsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-instances'](params).admins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppInstancesAppInstanceArnAdminsKey() {
  return ['app-instances', '/app-instances/{appInstanceArn}/admins', 'POST'] as const
}

export function usePostAppInstancesAppInstanceArnAdmins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppInstancesAppInstanceArnAdminsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['app-instances']>['admins']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['app-instances'](params).admins.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppInstanceUsersKey() {
  return ['app-instance-users', '/app-instance-users', 'POST'] as const
}

export function usePostAppInstanceUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['app-instance-users']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['app-instance-users']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['app-instance-users']['post']>[0]
      options?: Parameters<(typeof client)['app-instance-users']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppInstanceUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['app-instance-users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['app-instance-users']['post']>[0]
        options?: Parameters<(typeof client)['app-instance-users']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['app-instance-users']['post']>[0]
            options?: Parameters<(typeof client)['app-instance-users']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['app-instance-users'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdAttendeesKey(
  params: Parameters<typeof client.meetings>[0],
  options?: Parameters<ReturnType<typeof client.meetings>['attendees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meetings', '/meetings/{meetingId}/attendees', params, keyArgs] as const
}

export function useGetMeetingsMeetingIdAttendees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['attendees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdAttendeesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).attendees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingIdAttendees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['attendees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdAttendeesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).attendees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMeetingsMeetingIdAttendeesKey() {
  return ['meetings', '/meetings/{meetingId}/attendees', 'POST'] as const
}

export function usePostMeetingsMeetingIdAttendees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['attendees']['post']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['attendees']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeetingsMeetingIdAttendeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['attendees']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['attendees']['post']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['attendees']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.meetings>['attendees']['post']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['attendees']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.meetings(params).attendees.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdBotsKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['bots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/bots', params, keyArgs] as const
}

export function useGetAccountsAccountIdBots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['bots']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdBotsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).bots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdBots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['bots']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdBotsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).bots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsAccountIdBotsKey() {
  return ['accounts', '/accounts/{accountId}/bots', 'POST'] as const
}

export function usePostAccountsAccountIdBots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['bots']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['bots']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdBotsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['bots']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['bots']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['bots']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['bots']['post']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['bots']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).bots.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelsKey() {
  return ['channels', '/channels', 'POST'] as const
}

export function usePostChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channels.post>[0]
      options?: Parameters<typeof client.channels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channels.post>[0]
        options?: Parameters<typeof client.channels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channels.post>[0]
            options?: Parameters<typeof client.channels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelsChannelArnBansKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['bans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channelArn}/bans', params, keyArgs] as const
}

export function useGetChannelsChannelArnBans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channels>['bans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnBansKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).bans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsChannelArnBans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channels>['bans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnBansKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).bans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChannelsChannelArnBansKey() {
  return ['channels', '/channels/{channelArn}/bans', 'POST'] as const
}

export function usePostChannelsChannelArnBans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channels>['bans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['bans']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelsChannelArnBansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['bans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channels>['bans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['bans']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.channels>['bans']['post']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['bans']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels(params).bans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelsChannelArnMembershipsKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channelArn}/memberships', params, keyArgs] as const
}

export function useGetChannelsChannelArnMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channels>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsChannelArnMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channels>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnMembershipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChannelsChannelArnMembershipsKey() {
  return ['channels', '/channels/{channelArn}/memberships', 'POST'] as const
}

export function usePostChannelsChannelArnMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channels>['memberships']['post']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['memberships']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelsChannelArnMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['memberships']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channels>['memberships']['post']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['memberships']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.channels>['memberships']['post']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['memberships']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .channels(params)
          .memberships.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelsChannelArnModeratorsKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['moderators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channelArn}/moderators', params, keyArgs] as const
}

export function useGetChannelsChannelArnModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channels>['moderators']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnModeratorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).moderators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsChannelArnModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channels>['moderators']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnModeratorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).moderators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChannelsChannelArnModeratorsKey() {
  return ['channels', '/channels/{channelArn}/moderators', 'POST'] as const
}

export function usePostChannelsChannelArnModerators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channels>['moderators']['post']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['moderators']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelsChannelArnModeratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['moderators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channels>['moderators']['post']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['moderators']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.channels>['moderators']['post']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['moderators']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels(params).moderators.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMediaCapturePipelinesKey(
  options?: Parameters<(typeof client)['media-capture-pipelines']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['media-capture-pipelines', '/media-capture-pipelines', keyArgs] as const
}

export function useGetMediaCapturePipelines<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['media-capture-pipelines']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['media-capture-pipelines']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['media-capture-pipelines']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaCapturePipelinesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['media-capture-pipelines']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-capture-pipelines'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaCapturePipelines<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['media-capture-pipelines']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['media-capture-pipelines']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['media-capture-pipelines']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaCapturePipelinesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['media-capture-pipelines']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-capture-pipelines'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMediaCapturePipelinesKey() {
  return ['media-capture-pipelines', '/media-capture-pipelines', 'POST'] as const
}

export function usePostMediaCapturePipelines<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['media-capture-pipelines']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['media-capture-pipelines']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['media-capture-pipelines']['post']>[0]
      options?: Parameters<(typeof client)['media-capture-pipelines']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMediaCapturePipelinesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['media-capture-pipelines']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['media-capture-pipelines']['post']>[0]
        options?: Parameters<(typeof client)['media-capture-pipelines']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['media-capture-pipelines']['post']>[0]
            options?: Parameters<(typeof client)['media-capture-pipelines']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['media-capture-pipelines'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeetingsKey(options?: Parameters<typeof client.meetings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meetings', '/meetings', keyArgs] as const
}

export function useGetMeetings<
  TError = Exclude<Awaited<ReturnType<typeof client.meetings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.meetings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.meetings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.meetings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetings<
  TError = Exclude<Awaited<ReturnType<typeof client.meetings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.meetings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.meetings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.meetings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMeetingsKey() {
  return ['meetings', '/meetings', 'POST'] as const
}

export function usePostMeetings<
  TError = Exclude<Awaited<ReturnType<typeof client.meetings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.meetings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.meetings.post>[0]
      options?: Parameters<typeof client.meetings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeetingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.meetings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.meetings.post>[0]
        options?: Parameters<typeof client.meetings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.meetings.post>[0]
            options?: Parameters<typeof client.meetings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.meetings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMeetingsMeetingIdDialOutsKey() {
  return ['meetings', '/meetings/{meetingId}/dial-outs', 'POST'] as const
}

export function usePostMeetingsMeetingIdDialOuts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['dial-outs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['dial-outs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['dial-outs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['dial-outs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeetingsMeetingIdDialOutsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['dial-outs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['dial-outs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['dial-outs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.meetings>['dial-outs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['dial-outs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          ['dial-outs'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMeetingsOperationCreateAttendeesKey() {
  return [
    'meetings#operation=create-attendees',
    '/meetings#operation=create-attendees',
    'POST',
  ] as const
}

export function usePostMeetingsOperationCreateAttendees<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['meetings#operation=create-attendees']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['meetings#operation=create-attendees']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['meetings#operation=create-attendees']['post']>[0]
      options: Parameters<(typeof client)['meetings#operation=create-attendees']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeetingsOperationCreateAttendeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['meetings#operation=create-attendees']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['meetings#operation=create-attendees']['post']>[0]
        options: Parameters<(typeof client)['meetings#operation=create-attendees']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['meetings#operation=create-attendees']['post']>[0]
            options: Parameters<(typeof client)['meetings#operation=create-attendees']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['meetings#operation=create-attendees'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneNumberOrdersKey(
  options?: Parameters<(typeof client)['phone-number-orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone-number-orders', '/phone-number-orders', keyArgs] as const
}

export function useGetPhoneNumberOrders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number-orders']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-number-orders']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['phone-number-orders']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['phone-number-orders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-number-orders'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumberOrders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number-orders']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-number-orders']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['phone-number-orders']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['phone-number-orders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-number-orders'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneNumberOrdersKey() {
  return ['phone-number-orders', '/phone-number-orders', 'POST'] as const
}

export function usePostPhoneNumberOrders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number-orders']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-number-orders']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['phone-number-orders']['post']>[0]
      options?: Parameters<(typeof client)['phone-number-orders']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumberOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['phone-number-orders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['phone-number-orders']['post']>[0]
        options?: Parameters<(typeof client)['phone-number-orders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['phone-number-orders']['post']>[0]
            options?: Parameters<(typeof client)['phone-number-orders']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['phone-number-orders'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceConnectorsVoiceConnectorIdProxySessionsKey(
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

export function useGetVoiceConnectorsVoiceConnectorIdProxySessions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdProxySessionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params)['proxy-sessions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceConnectorsVoiceConnectorIdProxySessions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdProxySessionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params)['proxy-sessions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVoiceConnectorsVoiceConnectorIdProxySessionsKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/proxy-sessions',
    'POST',
  ] as const
}

export function usePostVoiceConnectorsVoiceConnectorIdProxySessions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVoiceConnectorsVoiceConnectorIdProxySessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params)['proxy-sessions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdRoomsKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['rooms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}/rooms', params, keyArgs] as const
}

export function useGetAccountsAccountIdRooms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['rooms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdRoomsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdRooms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['rooms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdRoomsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).rooms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsAccountIdRoomsKey() {
  return ['accounts', '/accounts/{accountId}/rooms', 'POST'] as const
}

export function usePostAccountsAccountIdRooms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['rooms']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['rooms']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdRoomsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['rooms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['rooms']['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['rooms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['rooms']['post']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['rooms']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).rooms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdRoomsRoomIdMembershipsKey(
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

export function useGetAccountsAccountIdRoomsRoomIdMemberships<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdRoomsRoomIdMembershipsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          .rooms(params2)
          .memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdRoomsRoomIdMemberships<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdRoomsRoomIdMembershipsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          .rooms(params2)
          .memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsAccountIdRoomsRoomIdMembershipsKey() {
  return ['accounts', '/accounts/{accountId}/rooms/{roomId}/memberships', 'POST'] as const
}

export function usePostAccountsAccountIdRoomsRoomIdMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdRoomsRoomIdMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .rooms(params2)
          .memberships.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSipMediaApplicationsKey(
  options?: Parameters<(typeof client)['sip-media-applications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sip-media-applications', '/sip-media-applications', keyArgs] as const
}

export function useGetSipMediaApplications<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sip-media-applications']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['sip-media-applications']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['sip-media-applications']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSipMediaApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['sip-media-applications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sip-media-applications'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSipMediaApplications<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sip-media-applications']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['sip-media-applications']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['sip-media-applications']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSipMediaApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['sip-media-applications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sip-media-applications'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSipMediaApplicationsKey() {
  return ['sip-media-applications', '/sip-media-applications', 'POST'] as const
}

export function usePostSipMediaApplications<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sip-media-applications']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['sip-media-applications']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['sip-media-applications']['post']>[0]
      options?: Parameters<(typeof client)['sip-media-applications']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSipMediaApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['sip-media-applications']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['sip-media-applications']['post']>[0]
        options?: Parameters<(typeof client)['sip-media-applications']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['sip-media-applications']['post']>[0]
            options?: Parameters<(typeof client)['sip-media-applications']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sip-media-applications'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSipMediaApplicationsSipMediaApplicationIdCallsKey() {
  return [
    'sip-media-applications',
    '/sip-media-applications/{sipMediaApplicationId}/calls',
    'POST',
  ] as const
}

export function usePostSipMediaApplicationsSipMediaApplicationIdCalls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sip-media-applications']>['calls']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['sip-media-applications']>['calls']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSipMediaApplicationsSipMediaApplicationIdCallsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sip-media-applications']>['calls']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['sip-media-applications']>['calls']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['sip-media-applications']>['calls']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sip-media-applications']>['calls']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sip-media-applications'](params).calls.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSipRulesKey(options?: Parameters<(typeof client)['sip-rules']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sip-rules', '/sip-rules', keyArgs] as const
}

export function useGetSipRules<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sip-rules']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['sip-rules']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['sip-rules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSipRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['sip-rules']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sip-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSipRules<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sip-rules']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['sip-rules']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['sip-rules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSipRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['sip-rules']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sip-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSipRulesKey() {
  return ['sip-rules', '/sip-rules', 'POST'] as const
}

export function usePostSipRules<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sip-rules']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['sip-rules']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['sip-rules']['post']>[0]
      options?: Parameters<(typeof client)['sip-rules']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSipRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['sip-rules']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['sip-rules']['post']>[0]
        options?: Parameters<(typeof client)['sip-rules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['sip-rules']['post']>[0]
            options?: Parameters<(typeof client)['sip-rules']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sip-rules'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountsAccountIdUsersOperationCreateKey() {
  return ['accounts', '/accounts/{accountId}/users#operation=create', 'POST'] as const
}

export function usePostAccountsAccountIdUsersOperationCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.accounts>['users#operation=create']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['users#operation=create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['users#operation=create']['post']>[0]
        options: Parameters<ReturnType<typeof client.accounts>['users#operation=create']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdUsersOperationCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['users#operation=create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['users#operation=create']['post']>[0]
        options: Parameters<ReturnType<typeof client.accounts>['users#operation=create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.accounts>['users#operation=create']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.accounts>['users#operation=create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          ['users#operation=create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceConnectorsKey(
  options?: Parameters<(typeof client)['voice-connectors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['voice-connectors', '/voice-connectors', keyArgs] as const
}

export function useGetVoiceConnectors<
  TError = Exclude<Awaited<ReturnType<(typeof client)['voice-connectors']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['voice-connectors']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['voice-connectors']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['voice-connectors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['voice-connectors'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceConnectors<
  TError = Exclude<Awaited<ReturnType<(typeof client)['voice-connectors']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['voice-connectors']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['voice-connectors']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['voice-connectors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['voice-connectors'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVoiceConnectorsKey() {
  return ['voice-connectors', '/voice-connectors', 'POST'] as const
}

export function usePostVoiceConnectors<
  TError = Exclude<Awaited<ReturnType<(typeof client)['voice-connectors']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['voice-connectors']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['voice-connectors']['post']>[0]
      options?: Parameters<(typeof client)['voice-connectors']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVoiceConnectorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['voice-connectors']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['voice-connectors']['post']>[0]
        options?: Parameters<(typeof client)['voice-connectors']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['voice-connectors']['post']>[0]
            options?: Parameters<(typeof client)['voice-connectors']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceConnectorGroupsKey(
  options?: Parameters<(typeof client)['voice-connector-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['voice-connector-groups', '/voice-connector-groups', keyArgs] as const
}

export function useGetVoiceConnectorGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['voice-connector-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['voice-connector-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['voice-connector-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['voice-connector-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['voice-connector-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceConnectorGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['voice-connector-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['voice-connector-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['voice-connector-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['voice-connector-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['voice-connector-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVoiceConnectorGroupsKey() {
  return ['voice-connector-groups', '/voice-connector-groups', 'POST'] as const
}

export function usePostVoiceConnectorGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['voice-connector-groups']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['voice-connector-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['voice-connector-groups']['post']>[0]
      options?: Parameters<(typeof client)['voice-connector-groups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVoiceConnectorGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['voice-connector-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['voice-connector-groups']['post']>[0]
        options?: Parameters<(typeof client)['voice-connector-groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['voice-connector-groups']['post']>[0]
            options?: Parameters<(typeof client)['voice-connector-groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connector-groups'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{accountId}', params] as const
}

export function useGetAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsAccountIdKey() {
  return ['accounts', '/accounts/{accountId}', 'POST'] as const
}

export function usePostAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['post']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['post']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountsAccountIdKey() {
  return ['accounts', '/accounts/{accountId}', 'DELETE'] as const
}

export function useDeleteAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppInstancesAppInstanceArnKey(
  params: Parameters<(typeof client)['app-instances']>[0],
) {
  return ['app-instances', '/app-instances/{appInstanceArn}', params] as const
}

export function useGetAppInstancesAppInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['app-instances']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstancesAppInstanceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-instances'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppInstancesAppInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['app-instances']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstancesAppInstanceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-instances'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppInstancesAppInstanceArnKey() {
  return ['app-instances', '/app-instances/{appInstanceArn}', 'PUT'] as const
}

export function usePutAppInstancesAppInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['app-instances']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['app-instances']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppInstancesAppInstanceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['app-instances']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['app-instances']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['app-instances']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['app-instances']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['app-instances'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAppInstancesAppInstanceArnKey() {
  return ['app-instances', '/app-instances/{appInstanceArn}', 'DELETE'] as const
}

export function useDeleteAppInstancesAppInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['app-instances']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['app-instances']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppInstancesAppInstanceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instances']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['app-instances']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['app-instances']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['app-instances']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['app-instances']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['app-instances'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppInstancesAppInstanceArnAdminsAppInstanceAdminArnKey(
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

export function useGetAppInstancesAppInstanceArnAdminsAppInstanceAdminArn<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstancesAppInstanceArnAdminsAppInstanceAdminArnKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-instances'](params)
          .admins(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppInstancesAppInstanceArnAdminsAppInstanceAdminArn<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstancesAppInstanceArnAdminsAppInstanceAdminArnKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-instances'](params)
          .admins(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArnKey() {
  return [
    'app-instances',
    '/app-instances/{appInstanceArn}/admins/{appInstanceAdminArn}',
    'DELETE',
  ] as const
}

export function useDeleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  params2: Parameters<ReturnType<(typeof client)['app-instances']>['admins']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['app-instances']>['admins']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['app-instances'](params)
          .admins(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppInstancesAppInstanceArnStreamingConfigurationsKey(
  params: Parameters<(typeof client)['app-instances']>[0],
) {
  return [
    'app-instances',
    '/app-instances/{appInstanceArn}/streaming-configurations',
    params,
  ] as const
}

export function useGetAppInstancesAppInstanceArnStreamingConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstancesAppInstanceArnStreamingConfigurationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['app-instances'](params)['streaming-configurations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppInstancesAppInstanceArnStreamingConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstancesAppInstanceArnStreamingConfigurationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['app-instances']>['streaming-configurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['app-instances'](params)['streaming-configurations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppInstancesAppInstanceArnStreamingConfigurationsKey() {
  return [
    'app-instances',
    '/app-instances/{appInstanceArn}/streaming-configurations',
    'PUT',
  ] as const
}

export function usePutAppInstancesAppInstanceArnStreamingConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppInstancesAppInstanceArnStreamingConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['app-instances']>['streaming-configurations']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['app-instances'](params)[
          'streaming-configurations'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAppInstancesAppInstanceArnStreamingConfigurationsKey() {
  return [
    'app-instances',
    '/app-instances/{appInstanceArn}/streaming-configurations',
    'DELETE',
  ] as const
}

export function useDeleteAppInstancesAppInstanceArnStreamingConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppInstancesAppInstanceArnStreamingConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['app-instances']>['streaming-configurations']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['app-instances'](params)[
          'streaming-configurations'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppInstanceUsersAppInstanceUserArnKey(
  params: Parameters<(typeof client)['app-instance-users']>[0],
) {
  return ['app-instance-users', '/app-instance-users/{appInstanceUserArn}', params] as const
}

export function useGetAppInstanceUsersAppInstanceUserArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instance-users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['app-instance-users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstanceUsersAppInstanceUserArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-instance-users'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppInstanceUsersAppInstanceUserArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instance-users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['app-instance-users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstanceUsersAppInstanceUserArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['app-instance-users'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppInstanceUsersAppInstanceUserArnKey() {
  return ['app-instance-users', '/app-instance-users/{appInstanceUserArn}', 'PUT'] as const
}

export function usePutAppInstanceUsersAppInstanceUserArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instance-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['app-instance-users']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['app-instance-users']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppInstanceUsersAppInstanceUserArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['app-instance-users']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['app-instance-users']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['app-instance-users']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['app-instance-users']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['app-instance-users'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAppInstanceUsersAppInstanceUserArnKey() {
  return ['app-instance-users', '/app-instance-users/{appInstanceUserArn}', 'DELETE'] as const
}

export function useDeleteAppInstanceUsersAppInstanceUserArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instance-users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['app-instance-users']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['app-instance-users']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppInstanceUsersAppInstanceUserArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['app-instance-users']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['app-instance-users']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['app-instance-users']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['app-instance-users']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['app-instance-users']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['app-instance-users'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdAttendeesAttendeeIdKey(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
) {
  return ['meetings', '/meetings/{meetingId}/attendees/{attendeeId}', params, params2] as const
}

export function useGetMeetingsMeetingIdAttendeesAttendeeId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdAttendeesAttendeeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).attendees(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingIdAttendeesAttendeeId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdAttendeesAttendeeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).attendees(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMeetingsMeetingIdAttendeesAttendeeIdKey() {
  return ['meetings', '/meetings/{meetingId}/attendees/{attendeeId}', 'DELETE'] as const
}

export function useDeleteMeetingsMeetingIdAttendeesAttendeeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMeetingsMeetingIdAttendeesAttendeeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.meetings>['attendees']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .attendees(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelsChannelArnKey(params: Parameters<typeof client.channels>[0]) {
  return ['channels', '/channels/{channelArn}', params] as const
}

export function useGetChannelsChannelArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsChannelArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutChannelsChannelArnKey() {
  return ['channels', '/channels/{channelArn}', 'PUT'] as const
}

export function usePutChannelsChannelArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channels>['put']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChannelsChannelArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channels>['put']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.channels>['put']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteChannelsChannelArnKey() {
  return ['channels', '/channels/{channelArn}', 'DELETE'] as const
}

export function useDeleteChannelsChannelArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChannelsChannelArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelsChannelArnBansMemberArnKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['bans']>[0],
) {
  return ['channels', '/channels/{channelArn}/bans/{memberArn}', params, params2] as const
}

export function useGetChannelsChannelArnBansMemberArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['bans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnBansMemberArnKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).bans(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsChannelArnBansMemberArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['bans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnBansMemberArnKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).bans(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteChannelsChannelArnBansMemberArnKey() {
  return ['channels', '/channels/{channelArn}/bans/{memberArn}', 'DELETE'] as const
}

export function useDeleteChannelsChannelArnBansMemberArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['bans']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChannelsChannelArnBansMemberArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.channels>['bans']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['bans']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .channels(params)
          .bans(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelsChannelArnMembershipsMemberArnKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['memberships']>[0],
) {
  return ['channels', '/channels/{channelArn}/memberships/{memberArn}', params, params2] as const
}

export function useGetChannelsChannelArnMembershipsMemberArn<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnMembershipsMemberArnKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .channels(params)
          .memberships(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsChannelArnMembershipsMemberArn<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnMembershipsMemberArnKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .channels(params)
          .memberships(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteChannelsChannelArnMembershipsMemberArnKey() {
  return ['channels', '/channels/{channelArn}/memberships/{memberArn}', 'DELETE'] as const
}

export function useDeleteChannelsChannelArnMembershipsMemberArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['memberships']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChannelsChannelArnMembershipsMemberArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['memberships']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .channels(params)
          .memberships(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelsChannelArnMessagesMessageIdKey(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
) {
  return ['channels', '/channels/{channelArn}/messages/{messageId}', params, params2] as const
}

export function useGetChannelsChannelArnMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnMessagesMessageIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).messages(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsChannelArnMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnMessagesMessageIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).messages(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutChannelsChannelArnMessagesMessageIdKey() {
  return ['channels', '/channels/{channelArn}/messages/{messageId}', 'PUT'] as const
}

export function usePutChannelsChannelArnMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChannelsChannelArnMessagesMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['messages']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .channels(params)
          .messages(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteChannelsChannelArnMessagesMessageIdKey() {
  return ['channels', '/channels/{channelArn}/messages/{messageId}', 'DELETE'] as const
}

export function useDeleteChannelsChannelArnMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.channels>['messages']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChannelsChannelArnMessagesMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.channels>['messages']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.channels>['messages']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['messages']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['messages']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .channels(params)
          .messages(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelsChannelArnModeratorsChannelModeratorArnKey(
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

export function useGetChannelsChannelArnModeratorsChannelModeratorArn<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnModeratorsChannelModeratorArnKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).moderators(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsChannelArnModeratorsChannelModeratorArn<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnModeratorsChannelModeratorArnKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).moderators(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteChannelsChannelArnModeratorsChannelModeratorArnKey() {
  return ['channels', '/channels/{channelArn}/moderators/{channelModeratorArn}', 'DELETE'] as const
}

export function useDeleteChannelsChannelArnModeratorsChannelModeratorArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['moderators']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChannelsChannelArnModeratorsChannelModeratorArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.channels>['moderators']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .channels(params)
          .moderators(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdBotsBotIdEventsConfigurationKey(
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

export function useGetAccountsAccountIdBotsBotIdEventsConfiguration<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdBotsBotIdEventsConfigurationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          .bots(params2)
          ['events-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdBotsBotIdEventsConfiguration<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdBotsBotIdEventsConfigurationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          .bots(params2)
          ['events-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountsAccountIdBotsBotIdEventsConfigurationKey() {
  return ['accounts', '/accounts/{accountId}/bots/{botId}/events-configuration', 'PUT'] as const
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
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountsAccountIdBotsBotIdEventsConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .bots(params2)
          ['events-configuration'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountsAccountIdBotsBotIdEventsConfigurationKey() {
  return ['accounts', '/accounts/{accountId}/bots/{botId}/events-configuration', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountsAccountIdBotsBotIdEventsConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['bots']>['events-configuration']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.accounts>['bots']
              >['events-configuration']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.accounts>['bots']
              >['events-configuration']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .bots(params2)
          ['events-configuration'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMediaCapturePipelinesMediaPipelineIdKey(
  params: Parameters<(typeof client)['media-capture-pipelines']>[0],
) {
  return ['media-capture-pipelines', '/media-capture-pipelines/{mediaPipelineId}', params] as const
}

export function useGetMediaCapturePipelinesMediaPipelineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-capture-pipelines']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['media-capture-pipelines']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaCapturePipelinesMediaPipelineIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-capture-pipelines'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMediaCapturePipelinesMediaPipelineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-capture-pipelines']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['media-capture-pipelines']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMediaCapturePipelinesMediaPipelineIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['media-capture-pipelines'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMediaCapturePipelinesMediaPipelineIdKey() {
  return [
    'media-capture-pipelines',
    '/media-capture-pipelines/{mediaPipelineId}',
    'DELETE',
  ] as const
}

export function useDeleteMediaCapturePipelinesMediaPipelineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['media-capture-pipelines']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMediaCapturePipelinesMediaPipelineIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['media-capture-pipelines']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['media-capture-pipelines']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['media-capture-pipelines'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdKey(params: Parameters<typeof client.meetings>[0]) {
  return ['meetings', '/meetings/{meetingId}', params] as const
}

export function useGetMeetingsMeetingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMeetingsMeetingIdKey() {
  return ['meetings', '/meetings/{meetingId}', 'DELETE'] as const
}

export function useDeleteMeetingsMeetingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.meetings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMeetingsMeetingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.meetings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.meetings>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.meetings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.meetings>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.meetings(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneNumbersPhoneNumberIdKey(
  params: Parameters<(typeof client)['phone-numbers']>[0],
) {
  return ['phone-numbers', '/phone-numbers/{phoneNumberId}', params] as const
}

export function useGetPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-numbers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['phone-numbers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersPhoneNumberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-numbers'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-numbers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['phone-numbers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersPhoneNumberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-numbers'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneNumbersPhoneNumberIdKey() {
  return ['phone-numbers', '/phone-numbers/{phoneNumberId}', 'POST'] as const
}

export function usePostPhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-numbers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['phone-numbers']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['phone-numbers']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumbersPhoneNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['phone-numbers']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['phone-numbers']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['phone-numbers']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['phone-numbers']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['phone-numbers'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePhoneNumbersPhoneNumberIdKey() {
  return ['phone-numbers', '/phone-numbers/{phoneNumberId}', 'DELETE'] as const
}

export function useDeletePhoneNumbersPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-numbers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['phone-numbers']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['phone-numbers']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneNumbersPhoneNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['phone-numbers']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['phone-numbers']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['phone-numbers']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['phone-numbers']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['phone-numbers'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdKey(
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

export function useGetVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['voice-connectors'](params)
          ['proxy-sessions'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['voice-connectors'](params)
          ['proxy-sessions'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/proxy-sessions/{proxySessionId}',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  params2: Parameters<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params)
          ['proxy-sessions'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/proxy-sessions/{proxySessionId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  params2: Parameters<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['voice-connectors']>['proxy-sessions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params)
          ['proxy-sessions'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdRoomsRoomIdKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
) {
  return ['accounts', '/accounts/{accountId}/rooms/{roomId}', params, params2] as const
}

export function useGetAccountsAccountIdRoomsRoomId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdRoomsRoomIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).rooms(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdRoomsRoomId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdRoomsRoomIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).rooms(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsAccountIdRoomsRoomIdKey() {
  return ['accounts', '/accounts/{accountId}/rooms/{roomId}', 'POST'] as const
}

export function usePostAccountsAccountIdRoomsRoomId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdRoomsRoomIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .rooms(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountsAccountIdRoomsRoomIdKey() {
  return ['accounts', '/accounts/{accountId}/rooms/{roomId}', 'DELETE'] as const
}

export function useDeleteAccountsAccountIdRoomsRoomId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountsAccountIdRoomsRoomIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['rooms']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .rooms(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountsAccountIdRoomsRoomIdMembershipsMemberIdKey() {
  return [
    'accounts',
    '/accounts/{accountId}/rooms/{roomId}/memberships/{memberId}',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdRoomsRoomIdMembershipsMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .rooms(params2)
          .memberships(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountsAccountIdRoomsRoomIdMembershipsMemberIdKey() {
  return [
    'accounts',
    '/accounts/{accountId}/rooms/{roomId}/memberships/{memberId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['rooms']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.accounts>['rooms']>['memberships']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountsAccountIdRoomsRoomIdMembershipsMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .rooms(params2)
          .memberships(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSipMediaApplicationsSipMediaApplicationIdKey(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
) {
  return [
    'sip-media-applications',
    '/sip-media-applications/{sipMediaApplicationId}',
    params,
  ] as const
}

export function useGetSipMediaApplicationsSipMediaApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSipMediaApplicationsSipMediaApplicationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sip-media-applications'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSipMediaApplicationsSipMediaApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSipMediaApplicationsSipMediaApplicationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sip-media-applications'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSipMediaApplicationsSipMediaApplicationIdKey() {
  return [
    'sip-media-applications',
    '/sip-media-applications/{sipMediaApplicationId}',
    'PUT',
  ] as const
}

export function usePutSipMediaApplicationsSipMediaApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sip-media-applications']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSipMediaApplicationsSipMediaApplicationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sip-media-applications']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['sip-media-applications']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sip-media-applications'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSipMediaApplicationsSipMediaApplicationIdKey() {
  return [
    'sip-media-applications',
    '/sip-media-applications/{sipMediaApplicationId}',
    'DELETE',
  ] as const
}

export function useDeleteSipMediaApplicationsSipMediaApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSipMediaApplicationsSipMediaApplicationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['sip-media-applications']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sip-media-applications'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSipRulesSipRuleIdKey(params: Parameters<(typeof client)['sip-rules']>[0]) {
  return ['sip-rules', '/sip-rules/{sipRuleId}', params] as const
}

export function useGetSipRulesSipRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sip-rules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSipRulesSipRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sip-rules'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSipRulesSipRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sip-rules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSipRulesSipRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sip-rules'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSipRulesSipRuleIdKey() {
  return ['sip-rules', '/sip-rules/{sipRuleId}', 'PUT'] as const
}

export function usePutSipRulesSipRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sip-rules']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['sip-rules']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSipRulesSipRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sip-rules']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['sip-rules']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['sip-rules']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['sip-rules']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sip-rules'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSipRulesSipRuleIdKey() {
  return ['sip-rules', '/sip-rules/{sipRuleId}', 'DELETE'] as const
}

export function useDeleteSipRulesSipRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['sip-rules']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['sip-rules']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSipRulesSipRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sip-rules']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['sip-rules']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['sip-rules']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['sip-rules']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['sip-rules']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sip-rules'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceConnectorsVoiceConnectorIdKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}', params] as const
}

export function useGetVoiceConnectorsVoiceConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['voice-connectors'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceConnectorsVoiceConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['voice-connectors'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVoiceConnectorsVoiceConnectorIdKey() {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}', 'PUT'] as const
}

export function usePutVoiceConnectorsVoiceConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['voice-connectors']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVoiceConnectorsVoiceConnectorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['voice-connectors']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['voice-connectors']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVoiceConnectorsVoiceConnectorIdKey() {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}', 'DELETE'] as const
}

export function useDeleteVoiceConnectorsVoiceConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['voice-connectors']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVoiceConnectorsVoiceConnectorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['voice-connectors']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['voice-connectors']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/emergency-calling-configuration',
    params,
  ] as const
}

export function useGetVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params)['emergency-calling-configuration'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceConnectorsVoiceConnectorIdEmergencyCallingConfiguration<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params)['emergency-calling-configuration'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/emergency-calling-configuration',
    'PUT',
  ] as const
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
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['emergency-calling-configuration']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params)[
          'emergency-calling-configuration'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/emergency-calling-configuration',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params)[
          'emergency-calling-configuration'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceConnectorGroupsVoiceConnectorGroupIdKey(
  params: Parameters<(typeof client)['voice-connector-groups']>[0],
) {
  return [
    'voice-connector-groups',
    '/voice-connector-groups/{voiceConnectorGroupId}',
    params,
  ] as const
}

export function useGetVoiceConnectorGroupsVoiceConnectorGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connector-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorGroupsVoiceConnectorGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['voice-connector-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceConnectorGroupsVoiceConnectorGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connector-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorGroupsVoiceConnectorGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['voice-connector-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVoiceConnectorGroupsVoiceConnectorGroupIdKey() {
  return [
    'voice-connector-groups',
    '/voice-connector-groups/{voiceConnectorGroupId}',
    'PUT',
  ] as const
}

export function usePutVoiceConnectorGroupsVoiceConnectorGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connector-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVoiceConnectorGroupsVoiceConnectorGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connector-groups'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVoiceConnectorGroupsVoiceConnectorGroupIdKey() {
  return [
    'voice-connector-groups',
    '/voice-connector-groups/{voiceConnectorGroupId}',
    'DELETE',
  ] as const
}

export function useDeleteVoiceConnectorGroupsVoiceConnectorGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connector-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVoiceConnectorGroupsVoiceConnectorGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connector-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['voice-connector-groups']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connector-groups'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceConnectorsVoiceConnectorIdOriginationKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}/origination', params] as const
}

export function useGetVoiceConnectorsVoiceConnectorIdOrigination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdOriginationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params).origination.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceConnectorsVoiceConnectorIdOrigination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdOriginationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params).origination.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVoiceConnectorsVoiceConnectorIdOriginationKey() {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}/origination', 'PUT'] as const
}

export function usePutVoiceConnectorsVoiceConnectorIdOrigination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['voice-connectors']>['origination']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['origination']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVoiceConnectorsVoiceConnectorIdOriginationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['voice-connectors']>['origination']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['origination']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['origination']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['origination']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params).origination.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVoiceConnectorsVoiceConnectorIdOriginationKey() {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}/origination', 'DELETE'] as const
}

export function useDeleteVoiceConnectorsVoiceConnectorIdOrigination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['origination']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['origination']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVoiceConnectorsVoiceConnectorIdOriginationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['origination']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['origination']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['origination']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['origination']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['origination']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params).origination.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/programmable-numbers/proxy',
    params,
  ] as const
}

export function useGetVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params)['programmable-numbers'].proxy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxy<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params)['programmable-numbers'].proxy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/programmable-numbers/proxy',
    'PUT',
  ] as const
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
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                (typeof client)['voice-connectors']
              >['programmable-numbers']['proxy']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['voice-connectors']
              >['programmable-numbers']['proxy']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params)[
          'programmable-numbers'
        ].proxy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/programmable-numbers/proxy',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['programmable-numbers']['proxy']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params)[
          'programmable-numbers'
        ].proxy.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceConnectorsVoiceConnectorIdStreamingConfigurationKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/streaming-configuration',
    params,
  ] as const
}

export function useGetVoiceConnectorsVoiceConnectorIdStreamingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdStreamingConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params)['streaming-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceConnectorsVoiceConnectorIdStreamingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdStreamingConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params)['streaming-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVoiceConnectorsVoiceConnectorIdStreamingConfigurationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/streaming-configuration',
    'PUT',
  ] as const
}

export function usePutVoiceConnectorsVoiceConnectorIdStreamingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVoiceConnectorsVoiceConnectorIdStreamingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params)[
          'streaming-configuration'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVoiceConnectorsVoiceConnectorIdStreamingConfigurationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/streaming-configuration',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVoiceConnectorsVoiceConnectorIdStreamingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['streaming-configuration']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params)[
          'streaming-configuration'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceConnectorsVoiceConnectorIdTerminationKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}/termination', params] as const
}

export function useGetVoiceConnectorsVoiceConnectorIdTermination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdTerminationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params).termination.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceConnectorsVoiceConnectorIdTermination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdTerminationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params).termination.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVoiceConnectorsVoiceConnectorIdTerminationKey() {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}/termination', 'PUT'] as const
}

export function usePutVoiceConnectorsVoiceConnectorIdTermination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['voice-connectors']>['termination']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['termination']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVoiceConnectorsVoiceConnectorIdTerminationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['voice-connectors']>['termination']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['termination']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['termination']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['termination']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params).termination.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVoiceConnectorsVoiceConnectorIdTerminationKey() {
  return ['voice-connectors', '/voice-connectors/{voiceConnectorId}/termination', 'DELETE'] as const
}

export function useDeleteVoiceConnectorsVoiceConnectorIdTermination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['termination']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['termination']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVoiceConnectorsVoiceConnectorIdTerminationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['termination']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['termination']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['termination']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['termination']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params).termination.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationDeleteKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/termination/credentials#operation=delete',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params).termination[
          'credentials#operation=delete'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdSettingsKey(params: Parameters<typeof client.accounts>[0]) {
  return ['accounts', '/accounts/{accountId}/settings', params] as const
}

export function useGetAccountsAccountIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountsAccountIdSettingsKey() {
  return ['accounts', '/accounts/{accountId}/settings', 'PUT'] as const
}

export function usePutAccountsAccountIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountsAccountIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts(params).settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppInstancesAppInstanceArnRetentionSettingsKey(
  params: Parameters<(typeof client)['app-instances']>[0],
) {
  return ['app-instances', '/app-instances/{appInstanceArn}/retention-settings', params] as const
}

export function useGetAppInstancesAppInstanceArnRetentionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['app-instances']>['retention-settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstancesAppInstanceArnRetentionSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['app-instances'](params)['retention-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppInstancesAppInstanceArnRetentionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['app-instances']>['retention-settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstancesAppInstanceArnRetentionSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['app-instances'](params)['retention-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppInstancesAppInstanceArnRetentionSettingsKey() {
  return ['app-instances', '/app-instances/{appInstanceArn}/retention-settings', 'PUT'] as const
}

export function usePutAppInstancesAppInstanceArnRetentionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['app-instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['app-instances']>['retention-settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['app-instances']>['retention-settings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppInstancesAppInstanceArnRetentionSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['app-instances']>['retention-settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['app-instances']>['retention-settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['app-instances']>['retention-settings']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['app-instances']>['retention-settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['app-instances']>['retention-settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['app-instances'](params)['retention-settings'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdBotsBotIdKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
) {
  return ['accounts', '/accounts/{accountId}/bots/{botId}', params, params2] as const
}

export function useGetAccountsAccountIdBotsBotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdBotsBotIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).bots(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdBotsBotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdBotsBotIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).bots(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsAccountIdBotsBotIdKey() {
  return ['accounts', '/accounts/{accountId}/bots/{botId}', 'POST'] as const
}

export function usePostAccountsAccountIdBotsBotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['bots']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdBotsBotIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['bots']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .bots(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSettingsKey() {
  return ['settings', '/settings'] as const
}

export function useGetSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSettingsKey() {
  return ['settings', '/settings', 'PUT'] as const
}

export function usePutSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.settings.put>[0]
      options?: Parameters<typeof client.settings.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.settings.put>[0]
        options?: Parameters<typeof client.settings.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.settings.put>[0]
            options?: Parameters<typeof client.settings.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEndpointsMessagingSessionKey() {
  return ['endpoints', '/endpoints/messaging-session'] as const
}

export function useGetEndpointsMessagingSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.endpoints)['messaging-session']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.endpoints)['messaging-session']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.endpoints)['messaging-session']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsMessagingSessionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.endpoints)['messaging-session']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints['messaging-session'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEndpointsMessagingSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.endpoints)['messaging-session']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.endpoints)['messaging-session']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.endpoints)['messaging-session']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsMessagingSessionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.endpoints)['messaging-session']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints['messaging-session'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneNumberOrdersPhoneNumberOrderIdKey(
  params: Parameters<(typeof client)['phone-number-orders']>[0],
) {
  return ['phone-number-orders', '/phone-number-orders/{phoneNumberOrderId}', params] as const
}

export function useGetPhoneNumberOrdersPhoneNumberOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number-orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number-orders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number-orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['phone-number-orders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberOrdersPhoneNumberOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number-orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-number-orders'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumberOrdersPhoneNumberOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number-orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number-orders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number-orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['phone-number-orders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberOrdersPhoneNumberOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number-orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-number-orders'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSettingsPhoneNumberKey() {
  return ['settings', '/settings/phone-number'] as const
}

export function useGetSettingsPhoneNumber<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['phone-number']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['phone-number']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings)['phone-number']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsPhoneNumberKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.settings)['phone-number']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings['phone-number'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsPhoneNumber<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['phone-number']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['phone-number']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.settings)['phone-number']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsPhoneNumberKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.settings)['phone-number']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings['phone-number'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSettingsPhoneNumberKey() {
  return ['settings', '/settings/phone-number', 'PUT'] as const
}

export function usePutSettingsPhoneNumber<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['phone-number']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['phone-number']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.settings)['phone-number']['put']>[0]
      options?: Parameters<(typeof client.settings)['phone-number']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSettingsPhoneNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.settings)['phone-number']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.settings)['phone-number']['put']>[0]
        options?: Parameters<(typeof client.settings)['phone-number']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.settings)['phone-number']['put']>[0]
            options?: Parameters<(typeof client.settings)['phone-number']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.settings['phone-number'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdRetentionSettingsKey(
  params: Parameters<typeof client.accounts>[0],
) {
  return ['accounts', '/accounts/{accountId}/retention-settings', params] as const
}

export function useGetAccountsAccountIdRetentionSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['retention-settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdRetentionSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          ['retention-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdRetentionSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.accounts>['retention-settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdRetentionSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          ['retention-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountsAccountIdRetentionSettingsKey() {
  return ['accounts', '/accounts/{accountId}/retention-settings', 'PUT'] as const
}

export function usePutAccountsAccountIdRetentionSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['retention-settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['retention-settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountsAccountIdRetentionSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['retention-settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['retention-settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.accounts>['retention-settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['retention-settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.accounts>['retention-settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          ['retention-settings'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationKey(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
) {
  return [
    'sip-media-applications',
    '/sip-media-applications/{sipMediaApplicationId}/logging-configuration',
    params,
  ] as const
}

export function useGetSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['sip-media-applications'](params)['logging-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['sip-media-applications'](params)['logging-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationKey() {
  return [
    'sip-media-applications',
    '/sip-media-applications/{sipMediaApplicationId}/logging-configuration',
    'PUT',
  ] as const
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
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['sip-media-applications']>['logging-configuration']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sip-media-applications'](params)[
          'logging-configuration'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdUsersUserIdKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
) {
  return ['accounts', '/accounts/{accountId}/users/{userId}', params, params2] as const
}

export function useGetAccountsAccountIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdUsersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).users(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdUsersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).users(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsAccountIdUsersUserIdKey() {
  return ['accounts', '/accounts/{accountId}/users/{userId}', 'POST'] as const
}

export function usePostAccountsAccountIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.accounts>['users']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .users(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdUsersUserIdSettingsKey(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
) {
  return ['accounts', '/accounts/{accountId}/users/{userId}/settings', params, params2] as const
}

export function useGetAccountsAccountIdUsersUserIdSettings<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdUsersUserIdSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          .users(params2)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountIdUsersUserIdSettings<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdUsersUserIdSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .accounts(params)
          .users(params2)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountsAccountIdUsersUserIdSettingsKey() {
  return ['accounts', '/accounts/{accountId}/users/{userId}/settings', 'PUT'] as const
}

export function usePutAccountsAccountIdUsersUserIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  params2: Parameters<ReturnType<typeof client.accounts>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountsAccountIdUsersUserIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.accounts>['users']>['settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          .users(params2)
          .settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceConnectorsVoiceConnectorIdLoggingConfigurationKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/logging-configuration',
    params,
  ] as const
}

export function useGetVoiceConnectorsVoiceConnectorIdLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdLoggingConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params)['logging-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceConnectorsVoiceConnectorIdLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdLoggingConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params)['logging-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVoiceConnectorsVoiceConnectorIdLoggingConfigurationKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/logging-configuration',
    'PUT',
  ] as const
}

export function usePutVoiceConnectorsVoiceConnectorIdLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVoiceConnectorsVoiceConnectorIdLoggingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['voice-connectors']>['logging-configuration']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params)[
          'logging-configuration'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceConnectorsVoiceConnectorIdTerminationHealthKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/termination/health',
    params,
  ] as const
}

export function useGetVoiceConnectorsVoiceConnectorIdTerminationHealth<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdTerminationHealthKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params).termination.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceConnectorsVoiceConnectorIdTerminationHealth<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdTerminationHealthKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['termination']['health']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params).termination.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsAccountIdUsersOperationAddKey() {
  return ['accounts', '/accounts/{accountId}/users#operation=add', 'POST'] as const
}

export function usePostAccountsAccountIdUsersOperationAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['users#operation=add']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['users#operation=add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['users#operation=add']['post']>[0]
        options: Parameters<ReturnType<typeof client.accounts>['users#operation=add']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsAccountIdUsersOperationAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['users#operation=add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.accounts>['users#operation=add']['post']>[0]
        options: Parameters<ReturnType<typeof client.accounts>['users#operation=add']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.accounts>['users#operation=add']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.accounts>['users#operation=add']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .accounts(params)
          ['users#operation=add'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppInstanceUsersAppInstanceArnKey(
  options: Parameters<(typeof client)['app-instance-users#app-instance-arn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'app-instance-users#app-instance-arn',
    '/app-instance-users#app-instance-arn',
    keyArgs,
  ] as const
}

export function useGetAppInstanceUsersAppInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['app-instance-users#app-instance-arn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['app-instance-users#app-instance-arn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['app-instance-users#app-instance-arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstanceUsersAppInstanceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['app-instance-users#app-instance-arn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['app-instance-users#app-instance-arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppInstanceUsersAppInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['app-instance-users#app-instance-arn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['app-instance-users#app-instance-arn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['app-instance-users#app-instance-arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppInstanceUsersAppInstanceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['app-instance-users#app-instance-arn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['app-instance-users#app-instance-arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdAttendeesAttendeeIdTagsKey(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
) {
  return ['meetings', '/meetings/{meetingId}/attendees/{attendeeId}/tags', params, params2] as const
}

export function useGetMeetingsMeetingIdAttendeesAttendeeIdTags<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdAttendeesAttendeeIdTagsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .meetings(params)
          .attendees(params2)
          .tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingIdAttendeesAttendeeIdTags<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdAttendeesAttendeeIdTagsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .meetings(params)
          .attendees(params2)
          .tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChannelsScopeAppInstanceUserMembershipsKey(
  options: Parameters<(typeof client)['channels#scope=app-instance-user-memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'channels#scope=app-instance-user-memberships',
    '/channels#scope=app-instance-user-memberships',
    keyArgs,
  ] as const
}

export function useGetChannelsScopeAppInstanceUserMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['channels#scope=app-instance-user-memberships']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['channels#scope=app-instance-user-memberships']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['channels#scope=app-instance-user-memberships']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsScopeAppInstanceUserMembershipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['channels#scope=app-instance-user-memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['channels#scope=app-instance-user-memberships'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsScopeAppInstanceUserMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['channels#scope=app-instance-user-memberships']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['channels#scope=app-instance-user-memberships']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['channels#scope=app-instance-user-memberships']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsScopeAppInstanceUserMembershipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['channels#scope=app-instance-user-memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['channels#scope=app-instance-user-memberships'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChannelsChannelArnMessagesKey(
  params: Parameters<typeof client.channels>[0],
  options?: Parameters<ReturnType<typeof client.channels>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/{channelArn}/messages', params, keyArgs] as const
}

export function useGetChannelsChannelArnMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channels>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsChannelArnMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channels>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsChannelArnMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChannelsChannelArnMessagesKey() {
  return ['channels', '/channels/{channelArn}/messages', 'POST'] as const
}

export function usePostChannelsChannelArnMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channels>['messages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['messages']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelsChannelArnMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channels>['messages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['messages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.channels>['messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['messages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels(params).messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelsAppInstanceArnKey(
  options: Parameters<(typeof client)['channels#app-instance-arn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels#app-instance-arn', '/channels#app-instance-arn', keyArgs] as const
}

export function useGetChannelsAppInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['channels#app-instance-arn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['channels#app-instance-arn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['channels#app-instance-arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsAppInstanceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['channels#app-instance-arn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['channels#app-instance-arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsAppInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['channels#app-instance-arn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['channels#app-instance-arn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['channels#app-instance-arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsAppInstanceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['channels#app-instance-arn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['channels#app-instance-arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChannelsScopeAppInstanceUserModeratedChannelsKey(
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

export function useGetChannelsScopeAppInstanceUserModeratedChannels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['channels#scope=app-instance-user-moderated-channels']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['channels#scope=app-instance-user-moderated-channels']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['channels#scope=app-instance-user-moderated-channels']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsScopeAppInstanceUserModeratedChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['channels#scope=app-instance-user-moderated-channels']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['channels#scope=app-instance-user-moderated-channels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsScopeAppInstanceUserModeratedChannels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['channels#scope=app-instance-user-moderated-channels']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['channels#scope=app-instance-user-moderated-channels']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['channels#scope=app-instance-user-moderated-channels']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsScopeAppInstanceUserModeratedChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['channels#scope=app-instance-user-moderated-channels']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['channels#scope=app-instance-user-moderated-channels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMeetingsMeetingIdTagsKey(params: Parameters<typeof client.meetings>[0]) {
  return ['meetings', '/meetings/{meetingId}/tags', params] as const
}

export function useGetMeetingsMeetingIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeetingsMeetingIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meetings>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeetingsMeetingIdTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meetings(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneNumbersKey(
  options?: Parameters<(typeof client)['phone-numbers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone-numbers', '/phone-numbers', keyArgs] as const
}

export function useGetPhoneNumbers<
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-numbers']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['phone-numbers']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['phone-numbers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['phone-numbers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-numbers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbers<
  TError = Exclude<Awaited<ReturnType<(typeof client)['phone-numbers']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['phone-numbers']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['phone-numbers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['phone-numbers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-numbers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneNumberCountriesProductTypeKey(
  options: Parameters<(typeof client)['phone-number-countries#product-type']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'phone-number-countries#product-type',
    '/phone-number-countries#product-type',
    keyArgs,
  ] as const
}

export function useGetPhoneNumberCountriesProductType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number-countries#product-type']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-number-countries#product-type']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['phone-number-countries#product-type']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberCountriesProductTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['phone-number-countries#product-type']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['phone-number-countries#product-type'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumberCountriesProductType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number-countries#product-type']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-number-countries#product-type']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['phone-number-countries#product-type']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberCountriesProductTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['phone-number-countries#product-type']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['phone-number-countries#product-type'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsArnKey(options: Parameters<(typeof client)['tags#arn']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags#arn', '/tags#arn', keyArgs] as const
}

export function useGetTagsArn<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#arn']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['tags#arn']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['tags#arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['tags#arn']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tags#arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsArn<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#arn']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['tags#arn']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['tags#arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['tags#arn']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tags#arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVoiceConnectorsVoiceConnectorIdTerminationCredentialsKey(
  params: Parameters<(typeof client)['voice-connectors']>[0],
) {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/termination/credentials',
    params,
  ] as const
}

export function useGetVoiceConnectorsVoiceConnectorIdTerminationCredentials<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdTerminationCredentialsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params).termination.credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceConnectorsVoiceConnectorIdTerminationCredentials<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceConnectorsVoiceConnectorIdTerminationCredentialsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['voice-connectors']>['termination']['credentials']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['voice-connectors'](params).termination.credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationPutKey() {
  return [
    'voice-connectors',
    '/voice-connectors/{voiceConnectorId}/termination/credentials#operation=put',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client)['voice-connectors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationPutKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['voice-connectors'](params).termination[
          'credentials#operation=put'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSearchTypePhoneNumbersKey(
  options: Parameters<(typeof client)['search#type=phone-numbers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search#type=phone-numbers', '/search#type=phone-numbers', keyArgs] as const
}

export function useGetSearchTypePhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['search#type=phone-numbers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['search#type=phone-numbers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['search#type=phone-numbers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchTypePhoneNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['search#type=phone-numbers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['search#type=phone-numbers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchTypePhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['search#type=phone-numbers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['search#type=phone-numbers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['search#type=phone-numbers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchTypePhoneNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['search#type=phone-numbers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['search#type=phone-numbers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMeetingsMeetingIdTranscriptionOperationStartKey() {
  return ['meetings', '/meetings/{meetingId}/transcription#operation=start', 'POST'] as const
}

export function usePostMeetingsMeetingIdTranscriptionOperationStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['transcription#operation=start']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.meetings>['transcription#operation=start']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.meetings>['transcription#operation=start']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.meetings>['transcription#operation=start']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeetingsMeetingIdTranscriptionOperationStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.meetings>['transcription#operation=start']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.meetings>['transcription#operation=start']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.meetings>['transcription#operation=start']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.meetings>['transcription#operation=start']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.meetings>['transcription#operation=start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          ['transcription#operation=start'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMeetingsMeetingIdTranscriptionOperationStopKey() {
  return ['meetings', '/meetings/{meetingId}/transcription#operation=stop', 'POST'] as const
}

export function usePostMeetingsMeetingIdTranscriptionOperationStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['transcription#operation=stop']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.meetings>['transcription#operation=stop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.meetings>['transcription#operation=stop']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.meetings>['transcription#operation=stop']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeetingsMeetingIdTranscriptionOperationStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.meetings>['transcription#operation=stop']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.meetings>['transcription#operation=stop']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.meetings>['transcription#operation=stop']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.meetings>['transcription#operation=stop']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.meetings>['transcription#operation=stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          ['transcription#operation=stop'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAddKey() {
  return [
    'meetings',
    '/meetings/{meetingId}/attendees/{attendeeId}/tags#operation=add',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags#operation=add']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags#operation=add']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAddKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags#operation=add']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.meetings>['attendees']>['tags#operation=add']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .attendees(params2)
          ['tags#operation=add'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMeetingsMeetingIdTagsOperationAddKey() {
  return ['meetings', '/meetings/{meetingId}/tags#operation=add', 'POST'] as const
}

export function usePostMeetingsMeetingIdTagsOperationAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meetings>['tags#operation=add']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['tags#operation=add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['tags#operation=add']['post']>[0]
        options: Parameters<ReturnType<typeof client.meetings>['tags#operation=add']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeetingsMeetingIdTagsOperationAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['tags#operation=add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['tags#operation=add']['post']>[0]
        options: Parameters<ReturnType<typeof client.meetings>['tags#operation=add']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.meetings>['tags#operation=add']['post']>[0]
            options: Parameters<ReturnType<typeof client.meetings>['tags#operation=add']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          ['tags#operation=add'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagsOperationTagResourceKey() {
  return ['tags#operation=tag-resource', '/tags#operation=tag-resource', 'POST'] as const
}

export function usePostTagsOperationTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tags#operation=tag-resource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#operation=tag-resource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['tags#operation=tag-resource']['post']>[0]
      options: Parameters<(typeof client)['tags#operation=tag-resource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsOperationTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['tags#operation=tag-resource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['tags#operation=tag-resource']['post']>[0]
        options: Parameters<(typeof client)['tags#operation=tag-resource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['tags#operation=tag-resource']['post']>[0]
            options: Parameters<(typeof client)['tags#operation=tag-resource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['tags#operation=tag-resource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDeleteKey() {
  return [
    'meetings',
    '/meetings/{meetingId}/attendees/{attendeeId}/tags#operation=delete',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.meetings>[0],
  params2: Parameters<ReturnType<typeof client.meetings>['attendees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          .attendees(params2)
          ['tags#operation=delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMeetingsMeetingIdTagsOperationDeleteKey() {
  return ['meetings', '/meetings/{meetingId}/tags#operation=delete', 'POST'] as const
}

export function usePostMeetingsMeetingIdTagsOperationDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meetings>['tags#operation=delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meetings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['tags#operation=delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['tags#operation=delete']['post']>[0]
        options: Parameters<ReturnType<typeof client.meetings>['tags#operation=delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeetingsMeetingIdTagsOperationDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meetings>['tags#operation=delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meetings>['tags#operation=delete']['post']>[0]
        options: Parameters<ReturnType<typeof client.meetings>['tags#operation=delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.meetings>['tags#operation=delete']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.meetings>['tags#operation=delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .meetings(params)
          ['tags#operation=delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagsOperationUntagResourceKey() {
  return ['tags#operation=untag-resource', '/tags#operation=untag-resource', 'POST'] as const
}

export function usePostTagsOperationUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tags#operation=untag-resource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#operation=untag-resource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['tags#operation=untag-resource']['post']>[0]
      options: Parameters<(typeof client)['tags#operation=untag-resource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsOperationUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['tags#operation=untag-resource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['tags#operation=untag-resource']['post']>[0]
        options: Parameters<(typeof client)['tags#operation=untag-resource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['tags#operation=untag-resource']['post']>[0]
            options: Parameters<(typeof client)['tags#operation=untag-resource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['tags#operation=untag-resource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutChannelsChannelArnReadMarkerKey() {
  return ['channels', '/channels/{channelArn}/readMarker', 'PUT'] as const
}

export function usePutChannelsChannelArnReadMarker<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['readMarker']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['readMarker']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channels>['readMarker']['put']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['readMarker']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChannelsChannelArnReadMarkerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['readMarker']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channels>['readMarker']['put']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['readMarker']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.channels>['readMarker']['put']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['readMarker']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels(params).readMarker.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSipMediaApplicationsSipMediaApplicationIdCallsTransactionIdKey() {
  return [
    'sip-media-applications',
    '/sip-media-applications/{sipMediaApplicationId}/calls/{transactionId}',
    'POST',
  ] as const
}

export function usePostSipMediaApplicationsSipMediaApplicationIdCallsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sip-media-applications']>[0],
  params2: Parameters<ReturnType<(typeof client)['sip-media-applications']>['calls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostSipMediaApplicationsSipMediaApplicationIdCallsTransactionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['sip-media-applications']>['calls']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['sip-media-applications'](params)
          .calls(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmergencyCallingAddressKey() {
  return ['emergency-calling', '/emergency-calling/address', 'POST'] as const
}

export function usePostEmergencyCallingAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['emergency-calling']['address']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['emergency-calling']['address']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['emergency-calling']['address']['post']>[0]
      options?: Parameters<(typeof client)['emergency-calling']['address']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmergencyCallingAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['emergency-calling']['address']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['emergency-calling']['address']['post']>[0]
        options?: Parameters<(typeof client)['emergency-calling']['address']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['emergency-calling']['address']['post']>[0]
            options?: Parameters<(typeof client)['emergency-calling']['address']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['emergency-calling'].address.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
