import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getActionAddTagsKey() {
  return ['#Action=AddTags'] as const
}

export function getActionApplySecurityGroupsToLoadBalancerKey() {
  return ['#Action=ApplySecurityGroupsToLoadBalancer'] as const
}

export function getActionAttachLoadBalancerToSubnetsKey() {
  return ['#Action=AttachLoadBalancerToSubnets'] as const
}

export function getActionConfigureHealthCheckKey() {
  return ['#Action=ConfigureHealthCheck'] as const
}

export function getActionCreateAppCookieStickinessPolicyKey() {
  return ['#Action=CreateAppCookieStickinessPolicy'] as const
}

export function getActionCreateLBCookieStickinessPolicyKey() {
  return ['#Action=CreateLBCookieStickinessPolicy'] as const
}

export function getActionCreateLoadBalancerKey() {
  return ['#Action=CreateLoadBalancer'] as const
}

export function getActionCreateLoadBalancerListenersKey() {
  return ['#Action=CreateLoadBalancerListeners'] as const
}

export function getActionCreateLoadBalancerPolicyKey() {
  return ['#Action=CreateLoadBalancerPolicy'] as const
}

export function getActionDeleteLoadBalancerKey() {
  return ['#Action=DeleteLoadBalancer'] as const
}

export function getActionDeleteLoadBalancerListenersKey() {
  return ['#Action=DeleteLoadBalancerListeners'] as const
}

export function getActionDeleteLoadBalancerPolicyKey() {
  return ['#Action=DeleteLoadBalancerPolicy'] as const
}

export function getActionDeregisterInstancesFromLoadBalancerKey() {
  return ['#Action=DeregisterInstancesFromLoadBalancer'] as const
}

export function getActionDescribeAccountLimitsKey() {
  return ['#Action=DescribeAccountLimits'] as const
}

export function getActionDescribeInstanceHealthKey() {
  return ['#Action=DescribeInstanceHealth'] as const
}

export function getActionDescribeLoadBalancerAttributesKey() {
  return ['#Action=DescribeLoadBalancerAttributes'] as const
}

export function getActionDescribeLoadBalancerPoliciesKey() {
  return ['#Action=DescribeLoadBalancerPolicies'] as const
}

export function getActionDescribeLoadBalancerPolicyTypesKey() {
  return ['#Action=DescribeLoadBalancerPolicyTypes'] as const
}

export function getActionDescribeLoadBalancersKey() {
  return ['#Action=DescribeLoadBalancers'] as const
}

export function getActionDescribeTagsKey() {
  return ['#Action=DescribeTags'] as const
}

export function getActionDetachLoadBalancerFromSubnetsKey() {
  return ['#Action=DetachLoadBalancerFromSubnets'] as const
}

export function getActionDisableAvailabilityZonesForLoadBalancerKey() {
  return ['#Action=DisableAvailabilityZonesForLoadBalancer'] as const
}

export function getActionEnableAvailabilityZonesForLoadBalancerKey() {
  return ['#Action=EnableAvailabilityZonesForLoadBalancer'] as const
}

export function getActionModifyLoadBalancerAttributesKey() {
  return ['#Action=ModifyLoadBalancerAttributes'] as const
}

export function getActionRegisterInstancesWithLoadBalancerKey() {
  return ['#Action=RegisterInstancesWithLoadBalancer'] as const
}

export function getActionRemoveTagsKey() {
  return ['#Action=RemoveTags'] as const
}

export function getActionSetLoadBalancerListenerSSLCertificateKey() {
  return ['#Action=SetLoadBalancerListenerSSLCertificate'] as const
}

export function getActionSetLoadBalancerPoliciesForBackendServerKey() {
  return ['#Action=SetLoadBalancerPoliciesForBackendServer'] as const
}

export function getActionSetLoadBalancerPoliciesOfListenerKey() {
  return ['#Action=SetLoadBalancerPoliciesOfListener'] as const
}

export function getGetActionAddTagsKey(
  options: Parameters<(typeof client)['#Action=AddTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AddTags', '/#Action=AddTags', keyArgs] as const
}

export function useGetActionAddTags<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AddTags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAddTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=AddTags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionAddTags<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AddTags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAddTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=AddTags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionAddTagsKey() {
  return ['#Action=AddTags', '/#Action=AddTags', 'POST'] as const
}

export function usePostActionAddTags<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=AddTags']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=AddTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=AddTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionAddTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AddTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=AddTags']['post']>[0]
        options: Parameters<(typeof client)['#Action=AddTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=AddTags']['post']>[0]
            options: Parameters<(typeof client)['#Action=AddTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=AddTags'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionApplySecurityGroupsToLoadBalancerKey(
  options: Parameters<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ApplySecurityGroupsToLoadBalancer',
    '/#Action=ApplySecurityGroupsToLoadBalancer',
    keyArgs,
  ] as const
}

export function useGetActionApplySecurityGroupsToLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionApplySecurityGroupsToLoadBalancerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ApplySecurityGroupsToLoadBalancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionApplySecurityGroupsToLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionApplySecurityGroupsToLoadBalancerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ApplySecurityGroupsToLoadBalancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionApplySecurityGroupsToLoadBalancerKey() {
  return [
    '#Action=ApplySecurityGroupsToLoadBalancer',
    '/#Action=ApplySecurityGroupsToLoadBalancer',
    'POST',
  ] as const
}

export function usePostActionApplySecurityGroupsToLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']>[0]
      options: Parameters<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionApplySecurityGroupsToLoadBalancerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']>[0]
        options: Parameters<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']>[1]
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
              (typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ApplySecurityGroupsToLoadBalancer'].post(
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

export function getGetActionAttachLoadBalancerToSubnetsKey(
  options: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=AttachLoadBalancerToSubnets',
    '/#Action=AttachLoadBalancerToSubnets',
    keyArgs,
  ] as const
}

export function useGetActionAttachLoadBalancerToSubnets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAttachLoadBalancerToSubnetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=AttachLoadBalancerToSubnets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionAttachLoadBalancerToSubnets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAttachLoadBalancerToSubnetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=AttachLoadBalancerToSubnets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionAttachLoadBalancerToSubnetsKey() {
  return [
    '#Action=AttachLoadBalancerToSubnets',
    '/#Action=AttachLoadBalancerToSubnets',
    'POST',
  ] as const
}

export function usePostActionAttachLoadBalancerToSubnets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>[0]
      options: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionAttachLoadBalancerToSubnetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>[0]
        options: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>[0]
            options: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=AttachLoadBalancerToSubnets'].post(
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

export function getGetActionConfigureHealthCheckKey(
  options: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ConfigureHealthCheck', '/#Action=ConfigureHealthCheck', keyArgs] as const
}

export function useGetActionConfigureHealthCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionConfigureHealthCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ConfigureHealthCheck'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionConfigureHealthCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionConfigureHealthCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ConfigureHealthCheck'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionConfigureHealthCheckKey() {
  return ['#Action=ConfigureHealthCheck', '/#Action=ConfigureHealthCheck', 'POST'] as const
}

export function usePostActionConfigureHealthCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['post']>[0]
      options: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionConfigureHealthCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['post']>[0]
        options: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['post']>[0]
            options: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ConfigureHealthCheck'].post(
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

export function getGetActionCreateAppCookieStickinessPolicyKey(
  options: Parameters<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateAppCookieStickinessPolicy',
    '/#Action=CreateAppCookieStickinessPolicy',
    keyArgs,
  ] as const
}

export function useGetActionCreateAppCookieStickinessPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateAppCookieStickinessPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateAppCookieStickinessPolicy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateAppCookieStickinessPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateAppCookieStickinessPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateAppCookieStickinessPolicy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateAppCookieStickinessPolicyKey() {
  return [
    '#Action=CreateAppCookieStickinessPolicy',
    '/#Action=CreateAppCookieStickinessPolicy',
    'POST',
  ] as const
}

export function usePostActionCreateAppCookieStickinessPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateAppCookieStickinessPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateAppCookieStickinessPolicy'].post(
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

export function getGetActionCreateLBCookieStickinessPolicyKey(
  options: Parameters<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateLBCookieStickinessPolicy',
    '/#Action=CreateLBCookieStickinessPolicy',
    keyArgs,
  ] as const
}

export function useGetActionCreateLBCookieStickinessPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateLBCookieStickinessPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateLBCookieStickinessPolicy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateLBCookieStickinessPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateLBCookieStickinessPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateLBCookieStickinessPolicy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateLBCookieStickinessPolicyKey() {
  return [
    '#Action=CreateLBCookieStickinessPolicy',
    '/#Action=CreateLBCookieStickinessPolicy',
    'POST',
  ] as const
}

export function usePostActionCreateLBCookieStickinessPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateLBCookieStickinessPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateLBCookieStickinessPolicy'].post(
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

export function getGetActionCreateLoadBalancerKey(
  options: Parameters<(typeof client)['#Action=CreateLoadBalancer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateLoadBalancer', '/#Action=CreateLoadBalancer', keyArgs] as const
}

export function useGetActionCreateLoadBalancer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateLoadBalancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateLoadBalancerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateLoadBalancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateLoadBalancer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateLoadBalancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateLoadBalancerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateLoadBalancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateLoadBalancerKey() {
  return ['#Action=CreateLoadBalancer', '/#Action=CreateLoadBalancer', 'POST'] as const
}

export function usePostActionCreateLoadBalancer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateLoadBalancer']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateLoadBalancer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateLoadBalancerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateLoadBalancer']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateLoadBalancer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateLoadBalancer']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateLoadBalancer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateLoadBalancer'].post(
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

export function getGetActionCreateLoadBalancerListenersKey(
  options: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateLoadBalancerListeners',
    '/#Action=CreateLoadBalancerListeners',
    keyArgs,
  ] as const
}

export function useGetActionCreateLoadBalancerListeners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateLoadBalancerListenersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateLoadBalancerListeners'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateLoadBalancerListeners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateLoadBalancerListenersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateLoadBalancerListeners'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateLoadBalancerListenersKey() {
  return [
    '#Action=CreateLoadBalancerListeners',
    '/#Action=CreateLoadBalancerListeners',
    'POST',
  ] as const
}

export function usePostActionCreateLoadBalancerListeners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateLoadBalancerListenersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateLoadBalancerListeners'].post(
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

export function getGetActionCreateLoadBalancerPolicyKey(
  options: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateLoadBalancerPolicy', '/#Action=CreateLoadBalancerPolicy', keyArgs] as const
}

export function useGetActionCreateLoadBalancerPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateLoadBalancerPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateLoadBalancerPolicy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateLoadBalancerPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateLoadBalancerPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateLoadBalancerPolicy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateLoadBalancerPolicyKey() {
  return ['#Action=CreateLoadBalancerPolicy', '/#Action=CreateLoadBalancerPolicy', 'POST'] as const
}

export function usePostActionCreateLoadBalancerPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateLoadBalancerPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateLoadBalancerPolicy'].post(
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

export function getGetActionDeleteLoadBalancerKey(
  options: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteLoadBalancer', '/#Action=DeleteLoadBalancer', keyArgs] as const
}

export function useGetActionDeleteLoadBalancer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteLoadBalancerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteLoadBalancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteLoadBalancer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteLoadBalancerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteLoadBalancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteLoadBalancerKey() {
  return ['#Action=DeleteLoadBalancer', '/#Action=DeleteLoadBalancer', 'POST'] as const
}

export function usePostActionDeleteLoadBalancer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteLoadBalancerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteLoadBalancer'].post(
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

export function getGetActionDeleteLoadBalancerListenersKey(
  options: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteLoadBalancerListeners',
    '/#Action=DeleteLoadBalancerListeners',
    keyArgs,
  ] as const
}

export function useGetActionDeleteLoadBalancerListeners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteLoadBalancerListenersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteLoadBalancerListeners'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteLoadBalancerListeners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteLoadBalancerListenersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteLoadBalancerListeners'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteLoadBalancerListenersKey() {
  return [
    '#Action=DeleteLoadBalancerListeners',
    '/#Action=DeleteLoadBalancerListeners',
    'POST',
  ] as const
}

export function usePostActionDeleteLoadBalancerListeners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteLoadBalancerListenersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteLoadBalancerListeners'].post(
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

export function getGetActionDeleteLoadBalancerPolicyKey(
  options: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteLoadBalancerPolicy', '/#Action=DeleteLoadBalancerPolicy', keyArgs] as const
}

export function useGetActionDeleteLoadBalancerPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteLoadBalancerPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteLoadBalancerPolicy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteLoadBalancerPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteLoadBalancerPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteLoadBalancerPolicy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteLoadBalancerPolicyKey() {
  return ['#Action=DeleteLoadBalancerPolicy', '/#Action=DeleteLoadBalancerPolicy', 'POST'] as const
}

export function usePostActionDeleteLoadBalancerPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteLoadBalancerPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteLoadBalancerPolicy'].post(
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

export function getGetActionDeregisterInstancesFromLoadBalancerKey(
  options: Parameters<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeregisterInstancesFromLoadBalancer',
    '/#Action=DeregisterInstancesFromLoadBalancer',
    keyArgs,
  ] as const
}

export function useGetActionDeregisterInstancesFromLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeregisterInstancesFromLoadBalancerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeregisterInstancesFromLoadBalancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeregisterInstancesFromLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeregisterInstancesFromLoadBalancerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeregisterInstancesFromLoadBalancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeregisterInstancesFromLoadBalancerKey() {
  return [
    '#Action=DeregisterInstancesFromLoadBalancer',
    '/#Action=DeregisterInstancesFromLoadBalancer',
    'POST',
  ] as const
}

export function usePostActionDeregisterInstancesFromLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeregisterInstancesFromLoadBalancerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']>[0]
        options: Parameters<
          (typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']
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
              (typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeregisterInstancesFromLoadBalancer'].post(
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

export function getGetActionDescribeAccountLimitsKey(
  options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeAccountLimits', '/#Action=DescribeAccountLimits', keyArgs] as const
}

export function useGetActionDescribeAccountLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeAccountLimitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeAccountLimits'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeAccountLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeAccountLimitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeAccountLimits'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeAccountLimitsKey() {
  return ['#Action=DescribeAccountLimits', '/#Action=DescribeAccountLimits', 'POST'] as const
}

export function usePostActionDescribeAccountLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeAccountLimitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeAccountLimits'].post(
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

export function getGetActionDescribeInstanceHealthKey(
  options: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeInstanceHealth', '/#Action=DescribeInstanceHealth', keyArgs] as const
}

export function useGetActionDescribeInstanceHealth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeInstanceHealthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeInstanceHealth'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeInstanceHealth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeInstanceHealthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeInstanceHealth'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeInstanceHealthKey() {
  return ['#Action=DescribeInstanceHealth', '/#Action=DescribeInstanceHealth', 'POST'] as const
}

export function usePostActionDescribeInstanceHealth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeInstanceHealthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeInstanceHealth'].post(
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

export function getGetActionDescribeLoadBalancerAttributesKey(
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeLoadBalancerAttributes',
    '/#Action=DescribeLoadBalancerAttributes',
    keyArgs,
  ] as const
}

export function useGetActionDescribeLoadBalancerAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeLoadBalancerAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeLoadBalancerAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeLoadBalancerAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeLoadBalancerAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeLoadBalancerAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeLoadBalancerAttributesKey() {
  return [
    '#Action=DescribeLoadBalancerAttributes',
    '/#Action=DescribeLoadBalancerAttributes',
    'POST',
  ] as const
}

export function usePostActionDescribeLoadBalancerAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeLoadBalancerAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DescribeLoadBalancerAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeLoadBalancerAttributes'].post(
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

export function getGetActionDescribeLoadBalancerPoliciesKey(
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeLoadBalancerPolicies',
    '/#Action=DescribeLoadBalancerPolicies',
    keyArgs,
  ] as const
}

export function useGetActionDescribeLoadBalancerPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeLoadBalancerPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeLoadBalancerPolicies'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeLoadBalancerPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeLoadBalancerPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeLoadBalancerPolicies'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeLoadBalancerPoliciesKey() {
  return [
    '#Action=DescribeLoadBalancerPolicies',
    '/#Action=DescribeLoadBalancerPolicies',
    'POST',
  ] as const
}

export function usePostActionDescribeLoadBalancerPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeLoadBalancerPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeLoadBalancerPolicies'].post(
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

export function getGetActionDescribeLoadBalancerPolicyTypesKey(
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeLoadBalancerPolicyTypes',
    '/#Action=DescribeLoadBalancerPolicyTypes',
    keyArgs,
  ] as const
}

export function useGetActionDescribeLoadBalancerPolicyTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeLoadBalancerPolicyTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeLoadBalancerPolicyTypes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeLoadBalancerPolicyTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeLoadBalancerPolicyTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeLoadBalancerPolicyTypes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeLoadBalancerPolicyTypesKey() {
  return [
    '#Action=DescribeLoadBalancerPolicyTypes',
    '/#Action=DescribeLoadBalancerPolicyTypes',
    'POST',
  ] as const
}

export function usePostActionDescribeLoadBalancerPolicyTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeLoadBalancerPolicyTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeLoadBalancerPolicyTypes'].post(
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

export function getGetActionDescribeLoadBalancersKey(
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeLoadBalancers', '/#Action=DescribeLoadBalancers', keyArgs] as const
}

export function useGetActionDescribeLoadBalancers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeLoadBalancersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeLoadBalancers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeLoadBalancers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeLoadBalancersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeLoadBalancers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeLoadBalancersKey() {
  return ['#Action=DescribeLoadBalancers', '/#Action=DescribeLoadBalancers', 'POST'] as const
}

export function usePostActionDescribeLoadBalancers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeLoadBalancersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeLoadBalancers'].post(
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

export function getGetActionDescribeTagsKey(
  options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeTags', '/#Action=DescribeTags', keyArgs] as const
}

export function useGetActionDescribeTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeTags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeTags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeTagsKey() {
  return ['#Action=DescribeTags', '/#Action=DescribeTags', 'POST'] as const
}

export function usePostActionDescribeTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeTags']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeTags']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeTags'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDetachLoadBalancerFromSubnetsKey(
  options: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DetachLoadBalancerFromSubnets',
    '/#Action=DetachLoadBalancerFromSubnets',
    keyArgs,
  ] as const
}

export function useGetActionDetachLoadBalancerFromSubnets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDetachLoadBalancerFromSubnetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DetachLoadBalancerFromSubnets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDetachLoadBalancerFromSubnets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDetachLoadBalancerFromSubnetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DetachLoadBalancerFromSubnets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDetachLoadBalancerFromSubnetsKey() {
  return [
    '#Action=DetachLoadBalancerFromSubnets',
    '/#Action=DetachLoadBalancerFromSubnets',
    'POST',
  ] as const
}

export function usePostActionDetachLoadBalancerFromSubnets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>[0]
      options: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDetachLoadBalancerFromSubnetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>[0]
        options: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>[0]
            options: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DetachLoadBalancerFromSubnets'].post(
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

export function getGetActionDisableAvailabilityZonesForLoadBalancerKey(
  options: Parameters<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DisableAvailabilityZonesForLoadBalancer',
    '/#Action=DisableAvailabilityZonesForLoadBalancer',
    keyArgs,
  ] as const
}

export function useGetActionDisableAvailabilityZonesForLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDisableAvailabilityZonesForLoadBalancerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DisableAvailabilityZonesForLoadBalancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDisableAvailabilityZonesForLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDisableAvailabilityZonesForLoadBalancerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DisableAvailabilityZonesForLoadBalancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDisableAvailabilityZonesForLoadBalancerKey() {
  return [
    '#Action=DisableAvailabilityZonesForLoadBalancer',
    '/#Action=DisableAvailabilityZonesForLoadBalancer',
    'POST',
  ] as const
}

export function usePostActionDisableAvailabilityZonesForLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDisableAvailabilityZonesForLoadBalancerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']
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
              (typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#Action=DisableAvailabilityZonesForLoadBalancer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionEnableAvailabilityZonesForLoadBalancerKey(
  options: Parameters<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=EnableAvailabilityZonesForLoadBalancer',
    '/#Action=EnableAvailabilityZonesForLoadBalancer',
    keyArgs,
  ] as const
}

export function useGetActionEnableAvailabilityZonesForLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionEnableAvailabilityZonesForLoadBalancerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=EnableAvailabilityZonesForLoadBalancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionEnableAvailabilityZonesForLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionEnableAvailabilityZonesForLoadBalancerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=EnableAvailabilityZonesForLoadBalancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionEnableAvailabilityZonesForLoadBalancerKey() {
  return [
    '#Action=EnableAvailabilityZonesForLoadBalancer',
    '/#Action=EnableAvailabilityZonesForLoadBalancer',
    'POST',
  ] as const
}

export function usePostActionEnableAvailabilityZonesForLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionEnableAvailabilityZonesForLoadBalancerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']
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
              (typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=EnableAvailabilityZonesForLoadBalancer'].post(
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

export function getGetActionModifyLoadBalancerAttributesKey(
  options: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyLoadBalancerAttributes',
    '/#Action=ModifyLoadBalancerAttributes',
    keyArgs,
  ] as const
}

export function useGetActionModifyLoadBalancerAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyLoadBalancerAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ModifyLoadBalancerAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifyLoadBalancerAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyLoadBalancerAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ModifyLoadBalancerAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifyLoadBalancerAttributesKey() {
  return [
    '#Action=ModifyLoadBalancerAttributes',
    '/#Action=ModifyLoadBalancerAttributes',
    'POST',
  ] as const
}

export function usePostActionModifyLoadBalancerAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifyLoadBalancerAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifyLoadBalancerAttributes'].post(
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

export function getGetActionRegisterInstancesWithLoadBalancerKey(
  options: Parameters<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RegisterInstancesWithLoadBalancer',
    '/#Action=RegisterInstancesWithLoadBalancer',
    keyArgs,
  ] as const
}

export function useGetActionRegisterInstancesWithLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRegisterInstancesWithLoadBalancerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=RegisterInstancesWithLoadBalancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionRegisterInstancesWithLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRegisterInstancesWithLoadBalancerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=RegisterInstancesWithLoadBalancer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionRegisterInstancesWithLoadBalancerKey() {
  return [
    '#Action=RegisterInstancesWithLoadBalancer',
    '/#Action=RegisterInstancesWithLoadBalancer',
    'POST',
  ] as const
}

export function usePostActionRegisterInstancesWithLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']>[0]
      options: Parameters<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionRegisterInstancesWithLoadBalancerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']>[0]
        options: Parameters<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']>[1]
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
              (typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=RegisterInstancesWithLoadBalancer'].post(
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

export function getGetActionRemoveTagsKey(
  options: Parameters<(typeof client)['#Action=RemoveTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RemoveTags', '/#Action=RemoveTags', keyArgs] as const
}

export function useGetActionRemoveTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RemoveTags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRemoveTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=RemoveTags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionRemoveTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RemoveTags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRemoveTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=RemoveTags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionRemoveTagsKey() {
  return ['#Action=RemoveTags', '/#Action=RemoveTags', 'POST'] as const
}

export function usePostActionRemoveTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=RemoveTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=RemoveTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionRemoveTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=RemoveTags']['post']>[0]
        options: Parameters<(typeof client)['#Action=RemoveTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=RemoveTags']['post']>[0]
            options: Parameters<(typeof client)['#Action=RemoveTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=RemoveTags'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionSetLoadBalancerListenerSSLCertificateKey(
  options: Parameters<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetLoadBalancerListenerSSLCertificate',
    '/#Action=SetLoadBalancerListenerSSLCertificate',
    keyArgs,
  ] as const
}

export function useGetActionSetLoadBalancerListenerSSLCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetLoadBalancerListenerSSLCertificateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=SetLoadBalancerListenerSSLCertificate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSetLoadBalancerListenerSSLCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetLoadBalancerListenerSSLCertificateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=SetLoadBalancerListenerSSLCertificate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSetLoadBalancerListenerSSLCertificateKey() {
  return [
    '#Action=SetLoadBalancerListenerSSLCertificate',
    '/#Action=SetLoadBalancerListenerSSLCertificate',
    'POST',
  ] as const
}

export function usePostActionSetLoadBalancerListenerSSLCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSetLoadBalancerListenerSSLCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']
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
              (typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SetLoadBalancerListenerSSLCertificate'].post(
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

export function getGetActionSetLoadBalancerPoliciesForBackendServerKey(
  options: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetLoadBalancerPoliciesForBackendServer',
    '/#Action=SetLoadBalancerPoliciesForBackendServer',
    keyArgs,
  ] as const
}

export function useGetActionSetLoadBalancerPoliciesForBackendServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetLoadBalancerPoliciesForBackendServerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=SetLoadBalancerPoliciesForBackendServer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSetLoadBalancerPoliciesForBackendServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetLoadBalancerPoliciesForBackendServerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=SetLoadBalancerPoliciesForBackendServer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSetLoadBalancerPoliciesForBackendServerKey() {
  return [
    '#Action=SetLoadBalancerPoliciesForBackendServer',
    '/#Action=SetLoadBalancerPoliciesForBackendServer',
    'POST',
  ] as const
}

export function usePostActionSetLoadBalancerPoliciesForBackendServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSetLoadBalancerPoliciesForBackendServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']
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
              (typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#Action=SetLoadBalancerPoliciesForBackendServer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionSetLoadBalancerPoliciesOfListenerKey(
  options: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetLoadBalancerPoliciesOfListener',
    '/#Action=SetLoadBalancerPoliciesOfListener',
    keyArgs,
  ] as const
}

export function useGetActionSetLoadBalancerPoliciesOfListener<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetLoadBalancerPoliciesOfListenerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=SetLoadBalancerPoliciesOfListener'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSetLoadBalancerPoliciesOfListener<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetLoadBalancerPoliciesOfListenerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=SetLoadBalancerPoliciesOfListener'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSetLoadBalancerPoliciesOfListenerKey() {
  return [
    '#Action=SetLoadBalancerPoliciesOfListener',
    '/#Action=SetLoadBalancerPoliciesOfListener',
    'POST',
  ] as const
}

export function usePostActionSetLoadBalancerPoliciesOfListener<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSetLoadBalancerPoliciesOfListenerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']>[0]
        options: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']>[1]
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
              (typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SetLoadBalancerPoliciesOfListener'].post(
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
