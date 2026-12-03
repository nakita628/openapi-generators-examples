import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getBillingKey() {
  return ['billing'] as const
}

export function getCheckKey() {
  return ['check'] as const
}

export function getEnterpriseKey() {
  return ['enterprise'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFrameworksKey() {
  return ['frameworks'] as const
}

export function getIntegrationsKey() {
  return ['integrations'] as const
}

export function getKeysKey() {
  return ['keys'] as const
}

export function getLabelsKey() {
  return ['labels'] as const
}

export function getPlansKey() {
  return ['plans'] as const
}

export function getProfileKey() {
  return ['profile'] as const
}

export function getResetKey() {
  return ['reset'] as const
}

export function getSetpasswordKey() {
  return ['setpassword'] as const
}

export function getTargetActionsKey() {
  return ['target-actions'] as const
}

export function getTargetsKey() {
  return ['targets'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getVulnerabilityDefinitionsKey() {
  return ['vulnerability_definitions'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getGetAccountIndexKey() {
  return ['account', '/account/'] as const
}

export function useGetAccountIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthObtainIndexKey() {
  return ['auth', '/auth/obtain/', 'POST'] as const
}

export function usePostAuthObtainIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.obtain.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.obtain.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.obtain.post>[0]
      options?: Parameters<typeof client.auth.obtain.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthObtainIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.obtain.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.obtain.post>[0]
        options?: Parameters<typeof client.auth.obtain.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.obtain.post>[0]
            options?: Parameters<typeof client.auth.obtain.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.obtain.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthRefreshIndexKey() {
  return ['auth', '/auth/refresh/', 'POST'] as const
}

export function usePostAuthRefreshIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.refresh.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.refresh.post>[0]
      options?: Parameters<typeof client.auth.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthRefreshIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.refresh.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.refresh.post>[0]
        options?: Parameters<typeof client.auth.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.refresh.post>[0]
            options?: Parameters<typeof client.auth.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthRevokeIndexKey() {
  return ['auth', '/auth/revoke/', 'POST'] as const
}

export function usePostAuthRevokeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.revoke.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.revoke.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.revoke.post>[0]
      options?: Parameters<typeof client.auth.revoke.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthRevokeIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.revoke.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.revoke.post>[0]
        options?: Parameters<typeof client.auth.revoke.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.revoke.post>[0]
            options?: Parameters<typeof client.auth.revoke.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthVerifyIndexKey() {
  return ['auth', '/auth/verify/', 'POST'] as const
}

export function usePostAuthVerifyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.verify.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.verify.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.verify.post>[0]
      options?: Parameters<typeof client.auth.verify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthVerifyIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.verify.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.verify.post>[0]
        options?: Parameters<typeof client.auth.verify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.verify.post>[0]
            options?: Parameters<typeof client.auth.verify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBillingIndexKey() {
  return ['billing', '/billing/'] as const
}

export function useGetBillingIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.billing.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBillingIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBillingIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.billing.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBillingIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBillingIndexKey() {
  return ['billing', '/billing/', 'PUT'] as const
}

export function usePutBillingIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.billing.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.billing.put>[0]
      options?: Parameters<typeof client.billing.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBillingIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.billing.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.billing.put>[0]
        options?: Parameters<typeof client.billing.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.billing.put>[0]
            options?: Parameters<typeof client.billing.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.billing.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBillingIndexKey() {
  return ['billing', '/billing/', 'PATCH'] as const
}

export function usePatchBillingIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.billing.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.billing.patch>[0]
      options?: Parameters<typeof client.billing.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBillingIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.billing.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.billing.patch>[0]
        options?: Parameters<typeof client.billing.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.billing.patch>[0]
            options?: Parameters<typeof client.billing.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.billing.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBillingActionsIndexKey() {
  return ['billing', '/billing/actions/', 'POST'] as const
}

export function usePostBillingActionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.actions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.billing.actions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.billing.actions.post>[0]
      options?: Parameters<typeof client.billing.actions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBillingActionsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.billing.actions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.billing.actions.post>[0]
        options?: Parameters<typeof client.billing.actions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.billing.actions.post>[0]
            options?: Parameters<typeof client.billing.actions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.billing.actions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBillingEstimateIndexKey() {
  return ['billing', '/billing/estimate/', 'POST'] as const
}

export function usePostBillingEstimateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.estimate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.billing.estimate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.billing.estimate.post>[0]
      options?: Parameters<typeof client.billing.estimate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBillingEstimateIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.billing.estimate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.billing.estimate.post>[0]
        options?: Parameters<typeof client.billing.estimate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.billing.estimate.post>[0]
            options?: Parameters<typeof client.billing.estimate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.billing.estimate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBillingSubscribeIndexKey() {
  return ['billing', '/billing/subscribe/', 'POST'] as const
}

export function usePostBillingSubscribeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.billing.subscribe.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.billing.subscribe.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.billing.subscribe.post>[0]
      options?: Parameters<typeof client.billing.subscribe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBillingSubscribeIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.billing.subscribe.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.billing.subscribe.post>[0]
        options?: Parameters<typeof client.billing.subscribe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.billing.subscribe.post>[0]
            options?: Parameters<typeof client.billing.subscribe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.billing.subscribe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCheckIndexKey() {
  return ['check', '/check/', 'POST'] as const
}

export function usePostCheckIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.check.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.check.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.check.post>[0]
      options?: Parameters<typeof client.check.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCheckIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.check.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.check.post>[0]
        options?: Parameters<typeof client.check.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.check.post>[0]
            options?: Parameters<typeof client.check.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.check.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEnterpriseAuthObtainIndexKey() {
  return ['enterprise', '/enterprise/auth/obtain/', 'POST'] as const
}

export function usePostEnterpriseAuthObtainIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise.auth.obtain.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.enterprise.auth.obtain.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.enterprise.auth.obtain.post>[0]
      options?: Parameters<typeof client.enterprise.auth.obtain.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnterpriseAuthObtainIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.enterprise.auth.obtain.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.enterprise.auth.obtain.post>[0]
        options?: Parameters<typeof client.enterprise.auth.obtain.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.enterprise.auth.obtain.post>[0]
            options?: Parameters<typeof client.enterprise.auth.obtain.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.enterprise.auth.obtain.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEnterpriseAuthRefreshIndexKey() {
  return ['enterprise', '/enterprise/auth/refresh/', 'POST'] as const
}

export function usePostEnterpriseAuthRefreshIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise.auth.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.enterprise.auth.refresh.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.enterprise.auth.refresh.post>[0]
      options?: Parameters<typeof client.enterprise.auth.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnterpriseAuthRefreshIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.enterprise.auth.refresh.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.enterprise.auth.refresh.post>[0]
        options?: Parameters<typeof client.enterprise.auth.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.enterprise.auth.refresh.post>[0]
            options?: Parameters<typeof client.enterprise.auth.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.enterprise.auth.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEnterpriseAuthRevokeIndexKey() {
  return ['enterprise', '/enterprise/auth/revoke/', 'POST'] as const
}

export function usePostEnterpriseAuthRevokeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise.auth.revoke.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.enterprise.auth.revoke.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.enterprise.auth.revoke.post>[0]
      options?: Parameters<typeof client.enterprise.auth.revoke.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnterpriseAuthRevokeIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.enterprise.auth.revoke.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.enterprise.auth.revoke.post>[0]
        options?: Parameters<typeof client.enterprise.auth.revoke.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.enterprise.auth.revoke.post>[0]
            options?: Parameters<typeof client.enterprise.auth.revoke.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.enterprise.auth.revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEnterpriseAuthVerifyIndexKey() {
  return ['enterprise', '/enterprise/auth/verify/', 'POST'] as const
}

export function usePostEnterpriseAuthVerifyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.enterprise.auth.verify.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.enterprise.auth.verify.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.enterprise.auth.verify.post>[0]
      options?: Parameters<typeof client.enterprise.auth.verify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnterpriseAuthVerifyIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.enterprise.auth.verify.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.enterprise.auth.verify.post>[0]
        options?: Parameters<typeof client.enterprise.auth.verify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.enterprise.auth.verify.post>[0]
            options?: Parameters<typeof client.enterprise.auth.verify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.enterprise.auth.verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEventsIndexKey() {
  return ['events', '/events/'] as const
}

export function useGetEventsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEventsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEventsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEventsIdIndexKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{id}/', params] as const
}

export function useGetEventsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFrameworksIndexKey(options?: Parameters<typeof client.frameworks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['frameworks', '/frameworks/', keyArgs] as const
}

export function useGetFrameworksIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.frameworks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.frameworks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.frameworks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFrameworksIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.frameworks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.frameworks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFrameworksIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.frameworks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.frameworks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.frameworks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFrameworksIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.frameworks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.frameworks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFrameworksIdIndexKey(params: Parameters<typeof client.frameworks>[0]) {
  return ['frameworks', '/frameworks/{id}/', params] as const
}

export function useGetFrameworksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.frameworks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.frameworks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.frameworks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.frameworks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFrameworksIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.frameworks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.frameworks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFrameworksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.frameworks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.frameworks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.frameworks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.frameworks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFrameworksIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.frameworks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.frameworks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIntegrationsIndexKey() {
  return ['integrations', '/integrations/'] as const
}

export function useGetIntegrationsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIntegrationsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIntegrationsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIntegrationsJiraCloudProjectsIndexKey() {
  return ['integrations', '/integrations/jira-cloud/projects/'] as const
}

export function useGetIntegrationsJiraCloudProjectsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.integrations)['jira-cloud']['projects']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.integrations)['jira-cloud']['projects']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.integrations)['jira-cloud']['projects']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraCloudProjectsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.integrations)['jira-cloud']['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-cloud'].projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsJiraCloudProjectsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.integrations)['jira-cloud']['projects']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.integrations)['jira-cloud']['projects']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.integrations)['jira-cloud']['projects']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraCloudProjectsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.integrations)['jira-cloud']['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-cloud'].projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIntegrationsJiraCloudProjectsProjectIdIssueTypesIndexKey(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
) {
  return [
    'integrations',
    '/integrations/jira-cloud/projects/{project_id}/issue_types/',
    params,
  ] as const
}

export function useGetIntegrationsJiraCloudProjectsProjectIdIssueTypesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraCloudProjectsProjectIdIssueTypesIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-cloud']
          .projects(params)
          .issue_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsJiraCloudProjectsProjectIdIssueTypesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraCloudProjectsProjectIdIssueTypesIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-cloud']
          .projects(params)
          .issue_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexKey(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
  >[0],
) {
  return [
    'integrations',
    '/integrations/jira-cloud/projects/{project_id}/issue_types/{issue_type_id}/priorities/',
    params,
    params2,
  ] as const
}

export function useGetIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['priorities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
            >['priorities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
      >['priorities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
            >['priorities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-cloud']
          .projects(params)
          .issue_types(params2)
          .priorities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['priorities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
            >['priorities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
      >['priorities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
            >['priorities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-cloud']
          .projects(params)
          .issue_types(params2)
          .priorities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndexKey(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
  >[0],
) {
  return [
    'integrations',
    '/integrations/jira-cloud/projects/{project_id}/issue_types/{issue_type_id}/status/',
    params,
    params2,
  ] as const
}

export function useGetIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndexKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-cloud']
          .projects(params)
          .issue_types(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-cloud']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndexKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-cloud']['projects']>['issue_types']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-cloud']
          .projects(params)
          .issue_types(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIntegrationsJiraServerProjectsIndexKey() {
  return ['integrations', '/integrations/jira-server/projects/'] as const
}

export function useGetIntegrationsJiraServerProjectsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.integrations)['jira-server']['projects']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.integrations)['jira-server']['projects']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.integrations)['jira-server']['projects']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraServerProjectsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.integrations)['jira-server']['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-server'].projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsJiraServerProjectsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.integrations)['jira-server']['projects']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.integrations)['jira-server']['projects']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.integrations)['jira-server']['projects']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraServerProjectsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.integrations)['jira-server']['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-server'].projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIntegrationsJiraServerProjectsProjectIdIssueTypesIndexKey(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
) {
  return [
    'integrations',
    '/integrations/jira-server/projects/{project_id}/issue_types/',
    params,
  ] as const
}

export function useGetIntegrationsJiraServerProjectsProjectIdIssueTypesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.integrations)['jira-server']['projects']
            >['issue_types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraServerProjectsProjectIdIssueTypesIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.integrations)['jira-server']['projects']
            >['issue_types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-server']
          .projects(params)
          .issue_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsJiraServerProjectsProjectIdIssueTypesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.integrations)['jira-server']['projects']
            >['issue_types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraServerProjectsProjectIdIssueTypesIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.integrations)['jira-server']['projects']
            >['issue_types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-server']
          .projects(params)
          .issue_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexKey(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
  >[0],
) {
  return [
    'integrations',
    '/integrations/jira-server/projects/{project_id}/issue_types/{issue_type_id}/priorities/',
    params,
    params2,
  ] as const
}

export function useGetIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['priorities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
            >['priorities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
      >['priorities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
            >['priorities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-server']
          .projects(params)
          .issue_types(params2)
          .priorities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['priorities']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
            >['priorities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
      >['priorities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
            >['priorities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-server']
          .projects(params)
          .issue_types(params2)
          .priorities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndexKey(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
  >[0],
) {
  return [
    'integrations',
    '/integrations/jira-server/projects/{project_id}/issue_types/{issue_type_id}/status/',
    params,
    params2,
  ] as const
}

export function useGetIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndexKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-server']
          .projects(params)
          .issue_types(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.integrations)['jira-server']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndexKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.integrations)['jira-server']['projects']>['issue_types']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations['jira-server']
          .projects(params)
          .issue_types(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKeysIndexKey(options?: Parameters<typeof client.keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys/', keyArgs] as const
}

export function useGetKeysIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKeysIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKeysIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKeysIndexKey() {
  return ['keys', '/keys/', 'POST'] as const
}

export function usePostKeysIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.keys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.keys.post>[0]
      options?: Parameters<typeof client.keys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKeysIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.keys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.keys.post>[0]
        options?: Parameters<typeof client.keys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.keys.post>[0]
            options?: Parameters<typeof client.keys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKeysIdIndexKey(params: Parameters<typeof client.keys>[0]) {
  return ['keys', '/keys/{id}/', params] as const
}

export function useGetKeysIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKeysIdIndexKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKeysIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKeysIdIndexKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteKeysIdIndexKey() {
  return ['keys', '/keys/{id}/', 'DELETE'] as const
}

export function useDeleteKeysIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.keys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKeysIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.keys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.keys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.keys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLabelsIndexKey(options?: Parameters<typeof client.labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels/', keyArgs] as const
}

export function useGetLabelsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.labels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLabelsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.labels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLabelsIndexKey() {
  return ['labels', '/labels/', 'POST'] as const
}

export function usePostLabelsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.labels.post>[0]
      options?: Parameters<typeof client.labels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLabelsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.labels.post>[0]
        options?: Parameters<typeof client.labels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.labels.post>[0]
            options?: Parameters<typeof client.labels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLabelsIdIndexKey(params: Parameters<typeof client.labels>[0]) {
  return ['labels', '/labels/{id}/', params] as const
}

export function useGetLabelsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.labels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLabelsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.labels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLabelsIdIndexKey() {
  return ['labels', '/labels/{id}/', 'PUT'] as const
}

export function usePutLabelsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.labels>['put']>[0]
        options?: Parameters<ReturnType<typeof client.labels>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLabelsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.labels>['put']>[0]
        options?: Parameters<ReturnType<typeof client.labels>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.labels>['put']>[0]
            options?: Parameters<ReturnType<typeof client.labels>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.labels(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLabelsIdIndexKey() {
  return ['labels', '/labels/{id}/', 'DELETE'] as const
}

export function useDeleteLabelsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.labels>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLabelsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.labels>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.labels>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.labels(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchLabelsIdIndexKey() {
  return ['labels', '/labels/{id}/', 'PATCH'] as const
}

export function usePatchLabelsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.labels>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.labels>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchLabelsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.labels>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.labels>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.labels>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.labels>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.labels(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlansIndexKey() {
  return ['plans', '/plans/'] as const
}

export function useGetPlansIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPlansIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlansIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPlansIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProfileIndexKey(options?: Parameters<typeof client.profile.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['profile', '/profile/', keyArgs] as const
}

export function useGetProfileIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfileIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProfileIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfileIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProfileChangePasswordIndexKey() {
  return ['profile', '/profile/change_password/', 'POST'] as const
}

export function usePostProfileChangePasswordIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.change_password.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.profile.change_password.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.profile.change_password.post>[0]
      options?: Parameters<typeof client.profile.change_password.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProfileChangePasswordIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.profile.change_password.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.profile.change_password.post>[0]
        options?: Parameters<typeof client.profile.change_password.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.profile.change_password.post>[0]
            options?: Parameters<typeof client.profile.change_password.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.profile.change_password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostResetIndexKey() {
  return ['reset', '/reset/', 'POST'] as const
}

export function usePostResetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.reset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.reset.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reset.post>[0]
      options?: Parameters<typeof client.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResetIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.reset.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reset.post>[0]
        options?: Parameters<typeof client.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reset.post>[0]
            options?: Parameters<typeof client.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetpasswordIndexKey() {
  return ['setpassword', '/setpassword/', 'POST'] as const
}

export function usePostSetpasswordIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.setpassword.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setpassword.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setpassword.post>[0]
      options?: Parameters<typeof client.setpassword.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetpasswordIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setpassword.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setpassword.post>[0]
        options?: Parameters<typeof client.setpassword.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setpassword.post>[0]
            options?: Parameters<typeof client.setpassword.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setpassword.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTargetActionsIndexKey() {
  return ['target-actions', '/target-actions/', 'POST'] as const
}

export function usePostTargetActionsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['target-actions']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['target-actions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['target-actions']['post']>[0]
      options?: Parameters<(typeof client)['target-actions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetActionsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['target-actions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['target-actions']['post']>[0]
        options?: Parameters<(typeof client)['target-actions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['target-actions']['post']>[0]
            options?: Parameters<(typeof client)['target-actions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['target-actions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsIndexKey(options?: Parameters<typeof client.targets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/', keyArgs] as const
}

export function useGetTargetsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.targets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTargetsIndexKey() {
  return ['targets', '/targets/', 'POST'] as const
}

export function usePostTargetsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.targets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.targets.post>[0]
      options?: Parameters<typeof client.targets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.targets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.targets.post>[0]
        options?: Parameters<typeof client.targets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.targets.post>[0]
            options?: Parameters<typeof client.targets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.targets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTargetsActivateIndexKey() {
  return ['targets', '/targets/activate/', 'POST'] as const
}

export function usePostTargetsActivateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.activate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.targets.activate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.targets.activate.post>[0]
      options?: Parameters<typeof client.targets.activate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetsActivateIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.targets.activate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.targets.activate.post>[0]
        options?: Parameters<typeof client.targets.activate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.targets.activate.post>[0]
            options?: Parameters<typeof client.targets.activate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.targets.activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsAllAverageFixTimeIndexKey() {
  return ['targets', '/targets/all/average_fix_time/'] as const
}

export function useGetTargetsAllAverageFixTimeIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.average_fix_time.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.targets.all.average_fix_time.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.average_fix_time.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllAverageFixTimeIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.targets.all.average_fix_time.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.average_fix_time.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsAllAverageFixTimeIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.average_fix_time.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.targets.all.average_fix_time.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.average_fix_time.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllAverageFixTimeIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.targets.all.average_fix_time.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.average_fix_time.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsAllNeedsAttentionPieIndexKey() {
  return ['targets', '/targets/all/needs_attention_pie/'] as const
}

export function useGetTargetsAllNeedsAttentionPieIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_pie.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.targets.all.needs_attention_pie.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.needs_attention_pie.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllNeedsAttentionPieIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.targets.all.needs_attention_pie.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.needs_attention_pie.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsAllNeedsAttentionPieIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_pie.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.targets.all.needs_attention_pie.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.needs_attention_pie.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllNeedsAttentionPieIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.targets.all.needs_attention_pie.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.needs_attention_pie.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsAllNeedsAttentionTopIndexKey() {
  return ['targets', '/targets/all/needs_attention_top/'] as const
}

export function useGetTargetsAllNeedsAttentionTopIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_top.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.targets.all.needs_attention_top.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.needs_attention_top.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllNeedsAttentionTopIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.targets.all.needs_attention_top.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.needs_attention_top.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsAllNeedsAttentionTopIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.needs_attention_top.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.targets.all.needs_attention_top.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.needs_attention_top.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllNeedsAttentionTopIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.targets.all.needs_attention_top.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.needs_attention_top.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsAllRiskTrendIndexKey() {
  return ['targets', '/targets/all/risk_trend/'] as const
}

export function useGetTargetsAllRiskTrendIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.all.risk_trend.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.targets.all.risk_trend.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.risk_trend.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllRiskTrendIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.targets.all.risk_trend.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.risk_trend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsAllRiskTrendIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.all.risk_trend.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.targets.all.risk_trend.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.risk_trend.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllRiskTrendIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.targets.all.risk_trend.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.risk_trend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsAllScansIndexKey(
  options?: Parameters<typeof client.targets.all.scans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/all/scans/', keyArgs] as const
}

export function useGetTargetsAllScansIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.all.scans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.targets.all.scans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.scans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllScansIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.targets.all.scans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.scans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsAllScansIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.all.scans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.targets.all.scans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.scans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllScansIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.targets.all.scans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.scans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsAllScheduledscansExpandedIndexKey(
  options?: Parameters<typeof client.targets.all.scheduledscans.expanded.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/all/scheduledscans/expanded/', keyArgs] as const
}

export function useGetTargetsAllScheduledscansExpandedIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.scheduledscans.expanded.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.targets.all.scheduledscans.expanded.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.scheduledscans.expanded.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllScheduledscansExpandedIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.targets.all.scheduledscans.expanded.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.scheduledscans.expanded.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsAllScheduledscansExpandedIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.scheduledscans.expanded.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.targets.all.scheduledscans.expanded.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.scheduledscans.expanded.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllScheduledscansExpandedIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.targets.all.scheduledscans.expanded.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.scheduledscans.expanded.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsAllSeverityTrendIndexKey() {
  return ['targets', '/targets/all/severity_trend/'] as const
}

export function useGetTargetsAllSeverityTrendIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.severity_trend.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.targets.all.severity_trend.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.severity_trend.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllSeverityTrendIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.targets.all.severity_trend.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.severity_trend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsAllSeverityTrendIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.targets.all.severity_trend.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.targets.all.severity_trend.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.severity_trend.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllSeverityTrendIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.targets.all.severity_trend.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.severity_trend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsAllTopVulnsIndexKey() {
  return ['targets', '/targets/all/top_vulns/'] as const
}

export function useGetTargetsAllTopVulnsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.all.top_vulns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.targets.all.top_vulns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.top_vulns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllTopVulnsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.targets.all.top_vulns.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.top_vulns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsAllTopVulnsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.all.top_vulns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.targets.all.top_vulns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.targets.all.top_vulns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsAllTopVulnsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.targets.all.top_vulns.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets.all.top_vulns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTargetsArchiveIndexKey() {
  return ['targets', '/targets/archive/', 'POST'] as const
}

export function usePostTargetsArchiveIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.archive.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.targets.archive.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.targets.archive.post>[0]
      options?: Parameters<typeof client.targets.archive.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetsArchiveIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.targets.archive.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.targets.archive.post>[0]
        options?: Parameters<typeof client.targets.archive.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.targets.archive.post>[0]
            options?: Parameters<typeof client.targets.archive.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.targets.archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTargetsArchivedIndexKey() {
  return ['targets', '/targets/archived/', 'POST'] as const
}

export function usePostTargetsArchivedIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.targets.archived.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.targets.archived.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.targets.archived.post>[0]
      options?: Parameters<typeof client.targets.archived.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetsArchivedIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.targets.archived.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.targets.archived.post>[0]
        options?: Parameters<typeof client.targets.archived.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.targets.archived.post>[0]
            options?: Parameters<typeof client.targets.archived.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.targets.archived.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsIdIndexKey(params: Parameters<typeof client.targets>[0]) {
  return ['targets', '/targets/{id}/', params] as const
}

export function useGetTargetsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.targets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.targets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTargetsIdIndexKey() {
  return ['targets', '/targets/{id}/', 'PUT'] as const
}

export function usePutTargetsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.targets>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTargetsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.targets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.targets>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.targets(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTargetsIdIndexKey() {
  return ['targets', '/targets/{id}/', 'DELETE'] as const
}

export function useDeleteTargetsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.targets>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.targets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTargetsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.targets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.targets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.targets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.targets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTargetsIdIndexKey() {
  return ['targets', '/targets/{id}/', 'PATCH'] as const
}

export function usePatchTargetsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.targets>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTargetsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.targets>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.targets>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.targets(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdAssetsIndexKey(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/assets/', params, keyArgs] as const
}

export function useGetTargetsTargetIdAssetsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['assets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdAssetsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdAssetsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['assets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdAssetsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTargetsTargetIdAssetsIndexKey() {
  return ['targets', '/targets/{target_id}/assets/', 'POST'] as const
}

export function usePostTargetsTargetIdAssetsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['assets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['assets']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetsTargetIdAssetsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['assets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['assets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['assets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.targets>['assets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.targets>['assets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.targets(params).assets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdAssetsIdIndexKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
) {
  return ['targets', '/targets/{target_id}/assets/{id}/', params, params2] as const
}

export function useGetTargetsTargetIdAssetsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdAssetsIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).assets(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdAssetsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdAssetsIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).assets(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTargetsTargetIdAssetsIdIndexKey() {
  return ['targets', '/targets/{target_id}/assets/{id}/', 'PUT'] as const
}

export function usePutTargetsTargetIdAssetsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTargetsTargetIdAssetsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .assets(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTargetsTargetIdAssetsIdIndexKey() {
  return ['targets', '/targets/{target_id}/assets/{id}/', 'DELETE'] as const
}

export function useDeleteTargetsTargetIdAssetsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTargetsTargetIdAssetsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.targets>['assets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .assets(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTargetsTargetIdAssetsIdIndexKey() {
  return ['targets', '/targets/{target_id}/assets/{id}/', 'PATCH'] as const
}

export function usePatchTargetsTargetIdAssetsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTargetsTargetIdAssetsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.targets>['assets']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.targets>['assets']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .assets(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTargetsTargetIdAssetsIdVerifyIndexKey() {
  return ['targets', '/targets/{target_id}/assets/{id}/verify/', 'POST'] as const
}

export function usePostTargetsTargetIdAssetsIdVerifyIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['assets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetsTargetIdAssetsIdVerifyIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']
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
              ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.targets>['assets']>['verify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .assets(params2)
          .verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdAverageFixTimeIndexKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/average_fix_time/', params] as const
}

export function useGetTargetsTargetIdAverageFixTimeIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['average_fix_time']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['average_fix_time']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['average_fix_time']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdAverageFixTimeIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['average_fix_time']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).average_fix_time.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdAverageFixTimeIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['average_fix_time']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['average_fix_time']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['average_fix_time']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdAverageFixTimeIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['average_fix_time']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).average_fix_time.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdEventsIndexKey(params: Parameters<typeof client.targets>[0]) {
  return ['targets', '/targets/{target_id}/events/', params] as const
}

export function useGetTargetsTargetIdEventsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdEventsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdEventsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdEventsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdEventsIdIndexKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['events']>[0],
) {
  return ['targets', '/targets/{target_id}/events/{id}/', params, params2] as const
}

export function useGetTargetsTargetIdEventsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['events']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['events']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['events']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdEventsIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['events']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).events(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdEventsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['events']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['events']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['events']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdEventsIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['events']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).events(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdFindingsIndexKey(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['findings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/findings/', params, keyArgs] as const
}

export function useGetTargetsTargetIdFindingsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['findings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdFindingsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).findings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdFindingsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['findings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdFindingsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).findings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTargetsTargetIdFindingsBulkReportIndexKey() {
  return ['targets', '/targets/{target_id}/findings/bulk/report/', 'POST'] as const
}

export function usePostTargetsTargetIdFindingsBulkReportIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['report']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['report']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['findings']['bulk']['report']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.targets>['findings']['bulk']['report']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetsTargetIdFindingsBulkReportIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['report']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['findings']['bulk']['report']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.targets>['findings']['bulk']['report']['post']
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
              ReturnType<typeof client.targets>['findings']['bulk']['report']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.targets>['findings']['bulk']['report']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .findings.bulk.report.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTargetsTargetIdFindingsBulkRetestIndexKey() {
  return ['targets', '/targets/{target_id}/findings/bulk/retest/', 'POST'] as const
}

export function usePostTargetsTargetIdFindingsBulkRetestIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetsTargetIdFindingsBulkRetestIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']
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
              ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.targets>['findings']['bulk']['retest']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .findings.bulk.retest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTargetsTargetIdFindingsBulkUpdateIndexKey() {
  return ['targets', '/targets/{target_id}/findings/bulk/update/', 'PATCH'] as const
}

export function usePatchTargetsTargetIdFindingsBulkUpdateIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTargetsTargetIdFindingsBulkUpdateIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']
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
              ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.targets>['findings']['bulk']['update']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .findings.bulk.update.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdFindingsReportIndexKey(
  params: Parameters<typeof client.targets>[0],
  options: Parameters<ReturnType<typeof client.targets>['findings']['report']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/findings/report/', params, keyArgs] as const
}

export function useGetTargetsTargetIdFindingsReportIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['report']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['report']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.targets>['findings']['report']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdFindingsReportIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['report']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).findings.report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdFindingsReportIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['report']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['report']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.targets>['findings']['report']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdFindingsReportIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['findings']['report']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).findings.report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdFindingsIdIndexKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
) {
  return ['targets', '/targets/{target_id}/findings/{id}/', params, params2] as const
}

export function useGetTargetsTargetIdFindingsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdFindingsIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).findings(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdFindingsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdFindingsIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).findings(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTargetsTargetIdFindingsIdIndexKey() {
  return ['targets', '/targets/{target_id}/findings/{id}/', 'PUT'] as const
}

export function usePutTargetsTargetIdFindingsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTargetsTargetIdFindingsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.targets>['findings']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .findings(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTargetsTargetIdFindingsIdIndexKey() {
  return ['targets', '/targets/{target_id}/findings/{id}/', 'PATCH'] as const
}

export function usePatchTargetsTargetIdFindingsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTargetsTargetIdFindingsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.targets>['findings']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .findings(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
) {
  return [
    'targets',
    '/targets/{target_id}/findings/{id}/integrations/jira-cloud/',
    params,
    params2,
  ] as const
}

export function useGetTargetsTargetIdFindingsIdIntegrationsJiraCloudIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-cloud']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['findings']>['integrations']['jira-cloud']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-cloud']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .findings(params2)
          .integrations['jira-cloud'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdFindingsIdIntegrationsJiraCloudIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-cloud']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['findings']>['integrations']['jira-cloud']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-cloud']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .findings(params2)
          .integrations['jira-cloud'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexKey() {
  return ['targets', '/targets/{target_id}/findings/{id}/integrations/jira-cloud/', 'PUT'] as const
}

export function usePutTargetsTargetIdFindingsIdIntegrationsJiraCloudIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-cloud']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-cloud']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-cloud']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-cloud']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-cloud']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-cloud']['put']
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
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-cloud']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-cloud']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .findings(params2)
          .integrations['jira-cloud'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexKey() {
  return [
    'targets',
    '/targets/{target_id}/findings/{id}/integrations/jira-cloud/',
    'PATCH',
  ] as const
}

export function usePatchTargetsTargetIdFindingsIdIntegrationsJiraCloudIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-cloud']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-cloud']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-cloud']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-cloud']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-cloud']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-cloud']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-cloud']['patch']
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
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-cloud']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-cloud']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .findings(params2)
          .integrations['jira-cloud'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdFindingsIdIntegrationsJiraServerIndexKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
) {
  return [
    'targets',
    '/targets/{target_id}/findings/{id}/integrations/jira-server/',
    params,
    params2,
  ] as const
}

export function useGetTargetsTargetIdFindingsIdIntegrationsJiraServerIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-server']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.targets>['findings']
      >['integrations']['jira-server']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdFindingsIdIntegrationsJiraServerIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-server']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .findings(params2)
          .integrations['jira-server'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdFindingsIdIntegrationsJiraServerIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-server']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.targets>['findings']
      >['integrations']['jira-server']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdFindingsIdIntegrationsJiraServerIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-server']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .findings(params2)
          .integrations['jira-server'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTargetsTargetIdFindingsIdIntegrationsJiraServerIndexKey() {
  return ['targets', '/targets/{target_id}/findings/{id}/integrations/jira-server/', 'PUT'] as const
}

export function usePutTargetsTargetIdFindingsIdIntegrationsJiraServerIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-server']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-server']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-server']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTargetsTargetIdFindingsIdIntegrationsJiraServerIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-server']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-server']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-server']['put']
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
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-server']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-server']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .findings(params2)
          .integrations['jira-server'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTargetsTargetIdFindingsIdIntegrationsJiraServerIndexKey() {
  return [
    'targets',
    '/targets/{target_id}/findings/{id}/integrations/jira-server/',
    'PATCH',
  ] as const
}

export function usePatchTargetsTargetIdFindingsIdIntegrationsJiraServerIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.targets>['findings']
        >['integrations']['jira-server']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-server']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-server']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-server']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTargetsTargetIdFindingsIdIntegrationsJiraServerIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.targets>['findings']
            >['integrations']['jira-server']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-server']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.targets>['findings']
          >['integrations']['jira-server']['patch']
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
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-server']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.targets>['findings']
              >['integrations']['jira-server']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .findings(params2)
          .integrations['jira-server'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdFindingsIdLogIndexKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
) {
  return ['targets', '/targets/{target_id}/findings/{id}/log/', params, params2] as const
}

export function useGetTargetsTargetIdFindingsIdLogIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdFindingsIdLogIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .findings(params2)
          .log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdFindingsIdLogIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdFindingsIdLogIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['log']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .findings(params2)
          .log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTargetsTargetIdFindingsIdRetestIndexKey() {
  return ['targets', '/targets/{target_id}/findings/{id}/retest/', 'POST'] as const
}

export function usePostTargetsTargetIdFindingsIdRetestIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['findings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetsTargetIdFindingsIdRetestIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']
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
              ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.targets>['findings']>['retest']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .findings(params2)
          .retest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdIntegrationsIndexKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/integrations/', params] as const
}

export function useGetTargetsTargetIdIntegrationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdIntegrationsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdIntegrationsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdIntegrationsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdIntegrationsJiraCloudIndexKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/integrations/jira-cloud/', params] as const
}

export function useGetTargetsTargetIdIntegrationsJiraCloudIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdIntegrationsJiraCloudIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .integrations['jira-cloud'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdIntegrationsJiraCloudIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdIntegrationsJiraCloudIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .integrations['jira-cloud'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTargetsTargetIdIntegrationsJiraCloudIndexKey() {
  return ['targets', '/targets/{target_id}/integrations/jira-cloud/', 'PUT'] as const
}

export function usePutTargetsTargetIdIntegrationsJiraCloudIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTargetsTargetIdIntegrationsJiraCloudIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']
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
              ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.targets>['integrations']['jira-cloud']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .integrations['jira-cloud'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTargetsTargetIdIntegrationsJiraCloudIndexKey() {
  return ['targets', '/targets/{target_id}/integrations/jira-cloud/', 'PATCH'] as const
}

export function usePatchTargetsTargetIdIntegrationsJiraCloudIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTargetsTargetIdIntegrationsJiraCloudIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']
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
              ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.targets>['integrations']['jira-cloud']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .integrations['jira-cloud'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdIntegrationsJiraServerIndexKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/integrations/jira-server/', params] as const
}

export function useGetTargetsTargetIdIntegrationsJiraServerIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdIntegrationsJiraServerIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .integrations['jira-server'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdIntegrationsJiraServerIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdIntegrationsJiraServerIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .integrations['jira-server'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTargetsTargetIdIntegrationsJiraServerIndexKey() {
  return ['targets', '/targets/{target_id}/integrations/jira-server/', 'PUT'] as const
}

export function usePutTargetsTargetIdIntegrationsJiraServerIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['integrations']['jira-server']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.targets>['integrations']['jira-server']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTargetsTargetIdIntegrationsJiraServerIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['integrations']['jira-server']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.targets>['integrations']['jira-server']['put']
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
              ReturnType<typeof client.targets>['integrations']['jira-server']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.targets>['integrations']['jira-server']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .integrations['jira-server'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTargetsTargetIdIntegrationsJiraServerIndexKey() {
  return ['targets', '/targets/{target_id}/integrations/jira-server/', 'PATCH'] as const
}

export function usePatchTargetsTargetIdIntegrationsJiraServerIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.targets>['integrations']['jira-server']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.targets>['integrations']['jira-server']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTargetsTargetIdIntegrationsJiraServerIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.targets>['integrations']['jira-server']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.targets>['integrations']['jira-server']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.targets>['integrations']['jira-server']['patch']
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
              ReturnType<typeof client.targets>['integrations']['jira-server']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.targets>['integrations']['jira-server']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .integrations['jira-server'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdIntegrationsSlackIndexKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/integrations/slack/', params] as const
}

export function useGetTargetsTargetIdIntegrationsSlackIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdIntegrationsSlackIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).integrations.slack.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdIntegrationsSlackIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdIntegrationsSlackIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).integrations.slack.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTargetsTargetIdIntegrationsSlackIndexKey() {
  return ['targets', '/targets/{target_id}/integrations/slack/', 'PUT'] as const
}

export function usePutTargetsTargetIdIntegrationsSlackIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['put']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTargetsTargetIdIntegrationsSlackIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['put']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.targets>['integrations']['slack']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .integrations.slack.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTargetsTargetIdIntegrationsSlackIndexKey() {
  return ['targets', '/targets/{target_id}/integrations/slack/', 'PATCH'] as const
}

export function usePatchTargetsTargetIdIntegrationsSlackIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTargetsTargetIdIntegrationsSlackIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['integrations']['slack']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.targets>['integrations']['slack']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.targets>['integrations']['slack']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .integrations.slack.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdKeysIndexKey(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/keys/', params, keyArgs] as const
}

export function useGetTargetsTargetIdKeysIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdKeysIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdKeysIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdKeysIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTargetsTargetIdKeysIndexKey() {
  return ['targets', '/targets/{target_id}/keys/', 'POST'] as const
}

export function usePostTargetsTargetIdKeysIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['keys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetsTargetIdKeysIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['keys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.targets>['keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.targets>['keys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.targets(params).keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdKeysIdIndexKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['keys']>[0],
) {
  return ['targets', '/targets/{target_id}/keys/{id}/', params, params2] as const
}

export function useGetTargetsTargetIdKeysIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdKeysIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).keys(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdKeysIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdKeysIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).keys(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTargetsTargetIdKeysIdIndexKey() {
  return ['targets', '/targets/{target_id}/keys/{id}/', 'DELETE'] as const
}

export function useDeleteTargetsTargetIdKeysIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTargetsTargetIdKeysIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.targets>['keys']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .keys(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdRiskTrendIndexKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/risk_trend/', params] as const
}

export function useGetTargetsTargetIdRiskTrendIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['risk_trend']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['risk_trend']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['risk_trend']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdRiskTrendIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['risk_trend']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).risk_trend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdRiskTrendIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['risk_trend']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['risk_trend']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['risk_trend']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdRiskTrendIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['risk_trend']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).risk_trend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTargetsTargetIdScanNowIndexKey() {
  return ['targets', '/targets/{target_id}/scan_now/', 'POST'] as const
}

export function usePostTargetsTargetIdScanNowIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scan_now']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scan_now']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['scan_now']['post']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['scan_now']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetsTargetIdScanNowIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scan_now']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['scan_now']['post']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['scan_now']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.targets>['scan_now']['post']>[0]
            options?: Parameters<ReturnType<typeof client.targets>['scan_now']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.targets(params).scan_now.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdScansIndexKey(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['scans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/scans/', params, keyArgs] as const
}

export function useGetTargetsTargetIdScansIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['scans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).scans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdScansIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['scans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).scans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdScansDatesIndexKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/scans/dates/', params] as const
}

export function useGetTargetsTargetIdScansDatesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['scans']['dates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansDatesIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).scans.dates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdScansDatesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['scans']['dates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansDatesIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['dates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).scans.dates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdScansRetrievePageIndexKey(
  params: Parameters<typeof client.targets>[0],
  options: Parameters<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/scans/retrieve_page/', params, keyArgs] as const
}

export function useGetTargetsTargetIdScansRetrievePageIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansRetrievePageIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).scans.retrieve_page.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdScansRetrievePageIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansRetrievePageIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scans']['retrieve_page']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).scans.retrieve_page.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdScansIdIndexKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
) {
  return ['targets', '/targets/{target_id}/scans/{id}/', params, params2] as const
}

export function useGetTargetsTargetIdScansIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).scans(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdScansIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).scans(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTargetsTargetIdScansIdCancelIndexKey() {
  return ['targets', '/targets/{target_id}/scans/{id}/cancel/', 'POST'] as const
}

export function usePostTargetsTargetIdScansIdCancelIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetsTargetIdScansIdCancelIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']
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
              ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.targets>['scans']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .scans(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdScansIdEndpointsIndexKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
) {
  return ['targets', '/targets/{target_id}/scans/{id}/endpoints/', params, params2] as const
}

export function useGetTargetsTargetIdScansIdEndpointsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansIdEndpointsIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .scans(params2)
          .endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdScansIdEndpointsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansIdEndpointsIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['endpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .scans(params2)
          .endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdScansIdReportIndexKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
) {
  return ['targets', '/targets/{target_id}/scans/{id}/report/', params, params2] as const
}

export function useGetTargetsTargetIdScansIdReportIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansIdReportIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .scans(params2)
          .report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdScansIdReportIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansIdReportIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .scans(params2)
          .report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdScansIdReportDefaultIndexKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
) {
  return ['targets', '/targets/{target_id}/scans/{id}/report/default/', params, params2] as const
}

export function useGetTargetsTargetIdScansIdReportDefaultIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansIdReportDefaultIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .scans(params2)
          .report.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdScansIdReportDefaultIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansIdReportDefaultIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.targets>['scans']>['report']['default']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .scans(params2)
          .report.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdScansIdReportOwaspIndexKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
) {
  return ['targets', '/targets/{target_id}/scans/{id}/report/owasp/', params, params2] as const
}

export function useGetTargetsTargetIdScansIdReportOwaspIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansIdReportOwaspIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .scans(params2)
          .report.owasp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdScansIdReportOwaspIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansIdReportOwaspIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.targets>['scans']>['report']['owasp']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .scans(params2)
          .report.owasp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdScansIdReportPciIndexKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
) {
  return ['targets', '/targets/{target_id}/scans/{id}/report/pci/', params, params2] as const
}

export function useGetTargetsTargetIdScansIdReportPciIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansIdReportPciIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .scans(params2)
          .report.pci.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdScansIdReportPciIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScansIdReportPciIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scans']>['report']['pci']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .scans(params2)
          .report.pci.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdScheduledscansIndexKey(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/scheduledscans/', params, keyArgs] as const
}

export function useGetTargetsTargetIdScheduledscansIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScheduledscansIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).scheduledscans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdScheduledscansIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScheduledscansIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).scheduledscans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTargetsTargetIdScheduledscansIndexKey() {
  return ['targets', '/targets/{target_id}/scheduledscans/', 'POST'] as const
}

export function usePostTargetsTargetIdScheduledscansIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['scheduledscans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetsTargetIdScheduledscansIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['scheduledscans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.targets>['scheduledscans']['post']>[0]
            options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .scheduledscans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdScheduledscansExpandedIndexKey(
  params: Parameters<typeof client.targets>[0],
  options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['targets', '/targets/{target_id}/scheduledscans/expanded/', params, keyArgs] as const
}

export function useGetTargetsTargetIdScheduledscansExpandedIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScheduledscansExpandedIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .scheduledscans.expanded.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdScheduledscansExpandedIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScheduledscansExpandedIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['scheduledscans']['expanded']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .scheduledscans.expanded.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdScheduledscansIdIndexKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
) {
  return ['targets', '/targets/{target_id}/scheduledscans/{id}/', params, params2] as const
}

export function useGetTargetsTargetIdScheduledscansIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScheduledscansIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .scheduledscans(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdScheduledscansIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdScheduledscansIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .targets(params)
          .scheduledscans(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTargetsTargetIdScheduledscansIdIndexKey() {
  return ['targets', '/targets/{target_id}/scheduledscans/{id}/', 'PUT'] as const
}

export function usePutTargetsTargetIdScheduledscansIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTargetsTargetIdScheduledscansIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']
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
              ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .scheduledscans(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTargetsTargetIdScheduledscansIdIndexKey() {
  return ['targets', '/targets/{target_id}/scheduledscans/{id}/', 'DELETE'] as const
}

export function useDeleteTargetsTargetIdScheduledscansIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTargetsTargetIdScheduledscansIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']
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
              ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .scheduledscans(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTargetsTargetIdScheduledscansIdIndexKey() {
  return ['targets', '/targets/{target_id}/scheduledscans/{id}/', 'PATCH'] as const
}

export function usePatchTargetsTargetIdScheduledscansIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['scheduledscans']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTargetsTargetIdScheduledscansIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']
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
              ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.targets>['scheduledscans']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .scheduledscans(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdSeverityTrendIndexKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/severity_trend/', params] as const
}

export function useGetTargetsTargetIdSeverityTrendIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['severity_trend']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['severity_trend']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['severity_trend']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdSeverityTrendIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['severity_trend']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).severity_trend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdSeverityTrendIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['severity_trend']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['severity_trend']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['severity_trend']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdSeverityTrendIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['severity_trend']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).severity_trend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdSiteIndexKey(params: Parameters<typeof client.targets>[0]) {
  return ['targets', '/targets/{target_id}/site/', params] as const
}

export function useGetTargetsTargetIdSiteIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['site']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['site']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdSiteIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['site']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).site.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdSiteIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['site']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['site']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdSiteIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['site']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).site.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTargetsTargetIdSiteIndexKey() {
  return ['targets', '/targets/{target_id}/site/', 'PUT'] as const
}

export function usePutTargetsTargetIdSiteIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['site']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['site']['put']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['site']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTargetsTargetIdSiteIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['site']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['site']['put']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['site']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.targets>['site']['put']>[0]
            options?: Parameters<ReturnType<typeof client.targets>['site']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.targets(params).site.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTargetsTargetIdSiteIndexKey() {
  return ['targets', '/targets/{target_id}/site/', 'PATCH'] as const
}

export function usePatchTargetsTargetIdSiteIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['site']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['site']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['site']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTargetsTargetIdSiteIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['site']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['site']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['site']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.targets>['site']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.targets>['site']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.targets(params).site.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTargetsTargetIdSiteVerifyIndexKey() {
  return ['targets', '/targets/{target_id}/site/verify/', 'POST'] as const
}

export function usePostTargetsTargetIdSiteVerifyIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['site']['verify']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['site']['verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['site']['verify']['post']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['site']['verify']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetsTargetIdSiteVerifyIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['site']['verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['site']['verify']['post']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['site']['verify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.targets>['site']['verify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.targets>['site']['verify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.targets(params).site.verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdTopVulnsIndexKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/top_vulns/', params] as const
}

export function useGetTargetsTargetIdTopVulnsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['top_vulns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['top_vulns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['top_vulns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdTopVulnsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['top_vulns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).top_vulns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdTopVulnsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['top_vulns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['top_vulns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['top_vulns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdTopVulnsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['top_vulns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).top_vulns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTargetsTargetIdWebhooksIndexKey(
  params: Parameters<typeof client.targets>[0],
) {
  return ['targets', '/targets/{target_id}/webhooks/', params] as const
}

export function useGetTargetsTargetIdWebhooksIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdWebhooksIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdWebhooksIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.targets>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdWebhooksIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTargetsTargetIdWebhooksIndexKey() {
  return ['targets', '/targets/{target_id}/webhooks/', 'POST'] as const
}

export function usePostTargetsTargetIdWebhooksIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['webhooks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetsTargetIdWebhooksIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.targets>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.targets>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.targets>['webhooks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.targets>['webhooks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.targets>['webhooks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.targets(params).webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTargetsTargetIdWebhooksIdIndexKey(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
) {
  return ['targets', '/targets/{target_id}/webhooks/{id}/', params, params2] as const
}

export function useGetTargetsTargetIdWebhooksIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdWebhooksIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).webhooks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTargetsTargetIdWebhooksIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTargetsTargetIdWebhooksIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.targets(params).webhooks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTargetsTargetIdWebhooksIdIndexKey() {
  return ['targets', '/targets/{target_id}/webhooks/{id}/', 'PUT'] as const
}

export function usePutTargetsTargetIdWebhooksIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTargetsTargetIdWebhooksIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.targets>['webhooks']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .webhooks(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTargetsTargetIdWebhooksIdIndexKey() {
  return ['targets', '/targets/{target_id}/webhooks/{id}/', 'DELETE'] as const
}

export function useDeleteTargetsTargetIdWebhooksIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTargetsTargetIdWebhooksIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.targets>['webhooks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .webhooks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTargetsTargetIdWebhooksIdIndexKey() {
  return ['targets', '/targets/{target_id}/webhooks/{id}/', 'PATCH'] as const
}

export function usePatchTargetsTargetIdWebhooksIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.targets>[0],
  params2: Parameters<ReturnType<typeof client.targets>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTargetsTargetIdWebhooksIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.targets>['webhooks']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .targets(params)
          .webhooks(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersIndexKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/', keyArgs] as const
}

export function useGetUsersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersIndexKey() {
  return ['users', '/users/', 'POST'] as const
}

export function usePostUsersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.post>[0]
        options?: Parameters<typeof client.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersIdIndexKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/', params] as const
}

export function useGetUsersIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersIdIndexKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersIdIndexKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUsersIdIndexKey() {
  return ['users', '/users/{id}/', 'PUT'] as const
}

export function usePutUsersIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersIdIndexKey() {
  return ['users', '/users/{id}/', 'DELETE'] as const
}

export function useDeleteUsersIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersIdIndexKey() {
  return ['users', '/users/{id}/', 'PATCH'] as const
}

export function usePatchUsersIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVulnerabilityDefinitionsIndexKey(
  options?: Parameters<typeof client.vulnerability_definitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vulnerability_definitions', '/vulnerability_definitions/', keyArgs] as const
}

export function useGetVulnerabilityDefinitionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.vulnerability_definitions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.vulnerability_definitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.vulnerability_definitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVulnerabilityDefinitionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.vulnerability_definitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vulnerability_definitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVulnerabilityDefinitionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.vulnerability_definitions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.vulnerability_definitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.vulnerability_definitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVulnerabilityDefinitionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.vulnerability_definitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vulnerability_definitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVulnerabilityDefinitionsIdIndexKey(
  params: Parameters<typeof client.vulnerability_definitions>[0],
) {
  return ['vulnerability_definitions', '/vulnerability_definitions/{id}/', params] as const
}

export function useGetVulnerabilityDefinitionsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vulnerability_definitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vulnerability_definitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vulnerability_definitions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.vulnerability_definitions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVulnerabilityDefinitionsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vulnerability_definitions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vulnerability_definitions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVulnerabilityDefinitionsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vulnerability_definitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vulnerability_definitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vulnerability_definitions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.vulnerability_definitions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVulnerabilityDefinitionsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vulnerability_definitions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vulnerability_definitions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksIndexKey() {
  return ['webhooks', '/webhooks/'] as const
}

export function useGetWebhooksIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebhooksIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebhooksIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhooksIndexKey() {
  return ['webhooks', '/webhooks/', 'POST'] as const
}

export function usePostWebhooksIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhooks.post>[0]
        options?: Parameters<typeof client.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksIdIndexKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{id}/', params] as const
}

export function useGetWebhooksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWebhooksIdIndexKey() {
  return ['webhooks', '/webhooks/{id}/', 'PUT'] as const
}

export function usePutWebhooksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebhooksIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebhooksIdIndexKey() {
  return ['webhooks', '/webhooks/{id}/', 'DELETE'] as const
}

export function useDeleteWebhooksIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhooksIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWebhooksIdIndexKey() {
  return ['webhooks', '/webhooks/{id}/', 'PATCH'] as const
}

export function usePatchWebhooksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWebhooksIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webhooks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
