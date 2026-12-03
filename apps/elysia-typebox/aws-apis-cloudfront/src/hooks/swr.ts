import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_20200531Key() {
  return ['2020-05-31'] as const
}

export function getPut20200531DistributionTargetDistributionIdAssociateAliasAliasKey() {
  return [
    '2020-05-31',
    '/2020-05-31/distribution/{TargetDistributionId}/associate-alias#Alias',
    'PUT',
  ] as const
}

export function usePut20200531DistributionTargetDistributionIdAssociateAliasAlias<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distribution']>['associate-alias#Alias']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['distribution']
            >['associate-alias#Alias']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['associate-alias#Alias']['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['associate-alias#Alias']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200531DistributionTargetDistributionIdAssociateAliasAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['distribution']
            >['associate-alias#Alias']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['associate-alias#Alias']['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['associate-alias#Alias']['put']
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
                (typeof client)['2020-05-31']['distribution']
              >['associate-alias#Alias']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['distribution']
              >['associate-alias#Alias']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          .distribution(params)
          ['associate-alias#Alias'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20200531DistributionPrimaryDistributionIdCopyKey() {
  return ['2020-05-31', '/2020-05-31/distribution/{PrimaryDistributionId}/copy', 'POST'] as const
}

export function usePost20200531DistributionPrimaryDistributionIdCopy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531DistributionPrimaryDistributionIdCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']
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
              ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['copy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          .distribution(params)
          .copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531CachePolicyKey(
  options?: Parameters<(typeof client)['2020-05-31']['cache-policy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/cache-policy', keyArgs] as const
}

export function useGet20200531CachePolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['cache-policy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531CachePolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['cache-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531CachePolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['cache-policy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531CachePolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['cache-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531CachePolicyKey() {
  return ['2020-05-31', '/2020-05-31/cache-policy', 'POST'] as const
}

export function usePost20200531CachePolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['cache-policy']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['cache-policy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531CachePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['cache-policy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['cache-policy']['post']>[0]
        options?: Parameters<(typeof client)['2020-05-31']['cache-policy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-05-31']['cache-policy']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['cache-policy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['cache-policy'].post(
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

export function getGet20200531OriginAccessIdentityCloudfrontKey(
  options?: Parameters<
    (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/origin-access-identity/cloudfront', keyArgs] as const
}

export function useGet20200531OriginAccessIdentityCloudfront<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginAccessIdentityCloudfrontKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['origin-access-identity'].cloudfront.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531OriginAccessIdentityCloudfront<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginAccessIdentityCloudfrontKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['origin-access-identity'].cloudfront.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531OriginAccessIdentityCloudfrontKey() {
  return ['2020-05-31', '/2020-05-31/origin-access-identity/cloudfront', 'POST'] as const
}

export function usePost20200531OriginAccessIdentityCloudfront<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']
      >[0]
      options?: Parameters<
        (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531OriginAccessIdentityCloudfrontKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']
        >[0]
        options?: Parameters<
          (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']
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
              (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31'][
          'origin-access-identity'
        ].cloudfront.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531ContinuousDeploymentPolicyKey(
  options?: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/continuous-deployment-policy', keyArgs] as const
}

export function useGet20200531ContinuousDeploymentPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531ContinuousDeploymentPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['continuous-deployment-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531ContinuousDeploymentPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531ContinuousDeploymentPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['continuous-deployment-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531ContinuousDeploymentPolicyKey() {
  return ['2020-05-31', '/2020-05-31/continuous-deployment-policy', 'POST'] as const
}

export function usePost20200531ContinuousDeploymentPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531ContinuousDeploymentPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']['post']>[0]
        options?: Parameters<
          (typeof client)['2020-05-31']['continuous-deployment-policy']['post']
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
              (typeof client)['2020-05-31']['continuous-deployment-policy']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2020-05-31']['continuous-deployment-policy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['continuous-deployment-policy'].post(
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

export function getGet20200531DistributionKey(
  options?: Parameters<(typeof client)['2020-05-31']['distribution']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/distribution', keyArgs] as const
}

export function useGet20200531Distribution<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['distribution']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31'].distribution.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531Distribution<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['distribution']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31'].distribution.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531DistributionKey() {
  return ['2020-05-31', '/2020-05-31/distribution', 'POST'] as const
}

export function usePost20200531Distribution<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['distribution']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['distribution']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531DistributionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['distribution']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['distribution']['post']>[0]
        options?: Parameters<(typeof client)['2020-05-31']['distribution']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-05-31']['distribution']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['distribution']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31'].distribution.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20200531DistributionWithTagsKey() {
  return ['2020-05-31', '/2020-05-31/distribution#WithTags', 'POST'] as const
}

export function usePost20200531DistributionWithTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['distribution#WithTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['distribution#WithTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['distribution#WithTags']['post']>[0]
      options: Parameters<(typeof client)['2020-05-31']['distribution#WithTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531DistributionWithTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['distribution#WithTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['distribution#WithTags']['post']>[0]
        options: Parameters<(typeof client)['2020-05-31']['distribution#WithTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-05-31']['distribution#WithTags']['post']>[0]
            options: Parameters<(typeof client)['2020-05-31']['distribution#WithTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['distribution#WithTags'].post(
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

export function getGet20200531FieldLevelEncryptionKey(
  options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/field-level-encryption', keyArgs] as const
}

export function useGet20200531FieldLevelEncryption<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FieldLevelEncryptionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['field-level-encryption'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531FieldLevelEncryption<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FieldLevelEncryptionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['field-level-encryption'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531FieldLevelEncryptionKey() {
  return ['2020-05-31', '/2020-05-31/field-level-encryption', 'POST'] as const
}

export function usePost20200531FieldLevelEncryption<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531FieldLevelEncryptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['post']>[0]
        options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['field-level-encryption'].post(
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

export function getGet20200531FieldLevelEncryptionProfileKey(
  options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/field-level-encryption-profile', keyArgs] as const
}

export function useGet20200531FieldLevelEncryptionProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FieldLevelEncryptionProfileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['field-level-encryption-profile'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531FieldLevelEncryptionProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FieldLevelEncryptionProfileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['field-level-encryption-profile'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531FieldLevelEncryptionProfileKey() {
  return ['2020-05-31', '/2020-05-31/field-level-encryption-profile', 'POST'] as const
}

export function usePost20200531FieldLevelEncryptionProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']['post']>[0]
      options?: Parameters<
        (typeof client)['2020-05-31']['field-level-encryption-profile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531FieldLevelEncryptionProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']['post']>[0]
        options?: Parameters<
          (typeof client)['2020-05-31']['field-level-encryption-profile']['post']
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
              (typeof client)['2020-05-31']['field-level-encryption-profile']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2020-05-31']['field-level-encryption-profile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['field-level-encryption-profile'].post(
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

export function getGet20200531FunctionKey(
  options?: Parameters<(typeof client)['2020-05-31']['function']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/function', keyArgs] as const
}

export function useGet20200531Function<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['function']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['function']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['function']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FunctionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['function']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31'].function.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531Function<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['function']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['function']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['function']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FunctionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['function']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31'].function.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531FunctionKey() {
  return ['2020-05-31', '/2020-05-31/function', 'POST'] as const
}

export function usePost20200531Function<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['function']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['function']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['function']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['function']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531FunctionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['function']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['function']['post']>[0]
        options?: Parameters<(typeof client)['2020-05-31']['function']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-05-31']['function']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['function']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31'].function.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531DistributionDistributionIdInvalidationKey(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-05-31',
    '/2020-05-31/distribution/{DistributionId}/invalidation',
    params,
    keyArgs,
  ] as const
}

export function useGet20200531DistributionDistributionIdInvalidation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionDistributionIdInvalidationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distribution(params)
          .invalidation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531DistributionDistributionIdInvalidation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionDistributionIdInvalidationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distribution(params)
          .invalidation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531DistributionDistributionIdInvalidationKey() {
  return ['2020-05-31', '/2020-05-31/distribution/{DistributionId}/invalidation', 'POST'] as const
}

export function usePost20200531DistributionDistributionIdInvalidation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531DistributionDistributionIdInvalidationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']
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
              ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          .distribution(params)
          .invalidation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531KeyGroupKey(
  options?: Parameters<(typeof client)['2020-05-31']['key-group']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/key-group', keyArgs] as const
}

export function useGet20200531KeyGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['key-group']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531KeyGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['key-group'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531KeyGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['key-group']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531KeyGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['key-group'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531KeyGroupKey() {
  return ['2020-05-31', '/2020-05-31/key-group', 'POST'] as const
}

export function usePost20200531KeyGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['key-group']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['key-group']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531KeyGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['key-group']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['key-group']['post']>[0]
        options?: Parameters<(typeof client)['2020-05-31']['key-group']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-05-31']['key-group']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['key-group']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['key-group'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531DistributionsDistributionIdMonitoringSubscriptionIndexKey(
  params: Parameters<(typeof client)['2020-05-31']['distributions']>[0],
) {
  return [
    '2020-05-31',
    '/2020-05-31/distributions/{DistributionId}/monitoring-subscription/',
    params,
  ] as const
}

export function useGet20200531DistributionsDistributionIdMonitoringSubscriptionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distributions']>['monitoring-subscription']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distributions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['distributions']
            >['monitoring-subscription']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributions']>['monitoring-subscription']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionsDistributionIdMonitoringSubscriptionIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['distributions']
            >['monitoring-subscription']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distributions(params)
          ['monitoring-subscription'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531DistributionsDistributionIdMonitoringSubscriptionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distributions']>['monitoring-subscription']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distributions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['distributions']
            >['monitoring-subscription']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributions']>['monitoring-subscription']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionsDistributionIdMonitoringSubscriptionIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['distributions']
            >['monitoring-subscription']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distributions(params)
          ['monitoring-subscription'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531DistributionsDistributionIdMonitoringSubscriptionIndexKey() {
  return [
    '2020-05-31',
    '/2020-05-31/distributions/{DistributionId}/monitoring-subscription/',
    'POST',
  ] as const
}

export function usePost20200531DistributionsDistributionIdMonitoringSubscriptionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2020-05-31']['distributions']
        >['monitoring-subscription']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distributions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['distributions']
            >['monitoring-subscription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['distributions']
          >['monitoring-subscription']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['distributions']
          >['monitoring-subscription']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPost20200531DistributionsDistributionIdMonitoringSubscriptionIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['distributions']
            >['monitoring-subscription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['distributions']
          >['monitoring-subscription']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['distributions']
          >['monitoring-subscription']['post']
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
                (typeof client)['2020-05-31']['distributions']
              >['monitoring-subscription']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['distributions']
              >['monitoring-subscription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          .distributions(params)
          ['monitoring-subscription'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20200531DistributionsDistributionIdMonitoringSubscriptionIndexKey() {
  return [
    '2020-05-31',
    '/2020-05-31/distributions/{DistributionId}/monitoring-subscription/',
    'DELETE',
  ] as const
}

export function useDelete20200531DistributionsDistributionIdMonitoringSubscriptionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2020-05-31']['distributions']
        >['monitoring-subscription']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distributions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['distributions']
            >['monitoring-subscription']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['distributions']
          >['monitoring-subscription']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['distributions']
          >['monitoring-subscription']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDelete20200531DistributionsDistributionIdMonitoringSubscriptionIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['distributions']
            >['monitoring-subscription']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['distributions']
          >['monitoring-subscription']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['distributions']
          >['monitoring-subscription']['delete']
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
                (typeof client)['2020-05-31']['distributions']
              >['monitoring-subscription']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['distributions']
              >['monitoring-subscription']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          .distributions(params)
          ['monitoring-subscription'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531OriginAccessControlKey(
  options?: Parameters<(typeof client)['2020-05-31']['origin-access-control']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/origin-access-control', keyArgs] as const
}

export function useGet20200531OriginAccessControl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['origin-access-control']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginAccessControlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['origin-access-control'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531OriginAccessControl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['origin-access-control']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginAccessControlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['origin-access-control'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531OriginAccessControlKey() {
  return ['2020-05-31', '/2020-05-31/origin-access-control', 'POST'] as const
}

export function usePost20200531OriginAccessControl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['origin-access-control']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['origin-access-control']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531OriginAccessControlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['origin-access-control']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['origin-access-control']['post']>[0]
        options?: Parameters<(typeof client)['2020-05-31']['origin-access-control']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-05-31']['origin-access-control']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['origin-access-control']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['origin-access-control'].post(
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

export function getGet20200531OriginRequestPolicyKey(
  options?: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/origin-request-policy', keyArgs] as const
}

export function useGet20200531OriginRequestPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginRequestPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['origin-request-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531OriginRequestPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginRequestPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['origin-request-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531OriginRequestPolicyKey() {
  return ['2020-05-31', '/2020-05-31/origin-request-policy', 'POST'] as const
}

export function usePost20200531OriginRequestPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531OriginRequestPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['post']>[0]
        options?: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['origin-request-policy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['origin-request-policy'].post(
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

export function getGet20200531PublicKeyKey(
  options?: Parameters<(typeof client)['2020-05-31']['public-key']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/public-key', keyArgs] as const
}

export function useGet20200531PublicKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['public-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531PublicKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['public-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531PublicKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['public-key']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531PublicKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['public-key'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531PublicKeyKey() {
  return ['2020-05-31', '/2020-05-31/public-key', 'POST'] as const
}

export function usePost20200531PublicKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['public-key']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['public-key']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531PublicKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['public-key']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['public-key']['post']>[0]
        options?: Parameters<(typeof client)['2020-05-31']['public-key']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-05-31']['public-key']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['public-key']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['public-key'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531RealtimeLogConfigKey(
  options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/realtime-log-config', keyArgs] as const
}

export function useGet20200531RealtimeLogConfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531RealtimeLogConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['realtime-log-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531RealtimeLogConfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531RealtimeLogConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['realtime-log-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531RealtimeLogConfigKey() {
  return ['2020-05-31', '/2020-05-31/realtime-log-config', 'POST'] as const
}

export function usePost20200531RealtimeLogConfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531RealtimeLogConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['post']>[0]
        options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['realtime-log-config'].post(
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

export function getGet20200531ResponseHeadersPolicyKey(
  options?: Parameters<(typeof client)['2020-05-31']['response-headers-policy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/response-headers-policy', keyArgs] as const
}

export function useGet20200531ResponseHeadersPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['response-headers-policy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531ResponseHeadersPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['response-headers-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531ResponseHeadersPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['response-headers-policy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531ResponseHeadersPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['response-headers-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531ResponseHeadersPolicyKey() {
  return ['2020-05-31', '/2020-05-31/response-headers-policy', 'POST'] as const
}

export function usePost20200531ResponseHeadersPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['response-headers-policy']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['response-headers-policy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531ResponseHeadersPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['response-headers-policy']['post']>[0]
        options?: Parameters<(typeof client)['2020-05-31']['response-headers-policy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-05-31']['response-headers-policy']['post']>[0]
            options?: Parameters<
              (typeof client)['2020-05-31']['response-headers-policy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['response-headers-policy'].post(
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

export function getGet20200531StreamingDistributionKey(
  options?: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/streaming-distribution', keyArgs] as const
}

export function useGet20200531StreamingDistribution<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531StreamingDistributionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['streaming-distribution'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531StreamingDistribution<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531StreamingDistributionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['streaming-distribution'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531StreamingDistributionKey() {
  return ['2020-05-31', '/2020-05-31/streaming-distribution', 'POST'] as const
}

export function usePost20200531StreamingDistribution<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531StreamingDistributionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['post']>[0]
        options?: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['post']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['streaming-distribution']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['streaming-distribution'].post(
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

export function getPost20200531StreamingDistributionWithTagsKey() {
  return ['2020-05-31', '/2020-05-31/streaming-distribution#WithTags', 'POST'] as const
}

export function usePost20200531StreamingDistributionWithTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']>[0]
      options: Parameters<
        (typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531StreamingDistributionWithTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']
        >[0]
        options: Parameters<
          (typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']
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
              (typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['2020-05-31']['streaming-distribution#WithTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['streaming-distribution#WithTags'].post(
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

export function getGet20200531CachePolicyIdKey(
  params: Parameters<(typeof client)['2020-05-31']['cache-policy']>[0],
) {
  return ['2020-05-31', '/2020-05-31/cache-policy/{Id}', params] as const
}

export function useGet20200531CachePolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['cache-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531CachePolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['cache-policy'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531CachePolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['cache-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531CachePolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['cache-policy'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20200531CachePolicyIdKey() {
  return ['2020-05-31', '/2020-05-31/cache-policy/{Id}', 'PUT'] as const
}

export function usePut20200531CachePolicyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['cache-policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200531CachePolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['cache-policy']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['cache-policy'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20200531CachePolicyIdKey() {
  return ['2020-05-31', '/2020-05-31/cache-policy/{Id}', 'DELETE'] as const
}

export function useDelete20200531CachePolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['cache-policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200531CachePolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']>[1]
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
              ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['cache-policy']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['cache-policy'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531OriginAccessIdentityCloudfrontIdKey(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0],
) {
  return ['2020-05-31', '/2020-05-31/origin-access-identity/cloudfront/{Id}', params] as const
}

export function useGet20200531OriginAccessIdentityCloudfrontId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginAccessIdentityCloudfrontIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['origin-access-identity']
          .cloudfront(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531OriginAccessIdentityCloudfrontId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginAccessIdentityCloudfrontIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['origin-access-identity']
          .cloudfront(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20200531OriginAccessIdentityCloudfrontIdKey() {
  return ['2020-05-31', '/2020-05-31/origin-access-identity/cloudfront/{Id}', 'DELETE'] as const
}

export function useDelete20200531OriginAccessIdentityCloudfrontId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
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
            (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200531OriginAccessIdentityCloudfrontIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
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
            (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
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
                (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['origin-access-identity']
          .cloudfront(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531ContinuousDeploymentPolicyIdKey(
  params: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0],
) {
  return ['2020-05-31', '/2020-05-31/continuous-deployment-policy/{Id}', params] as const
}

export function useGet20200531ContinuousDeploymentPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531ContinuousDeploymentPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['continuous-deployment-policy'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531ContinuousDeploymentPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531ContinuousDeploymentPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['continuous-deployment-policy'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20200531ContinuousDeploymentPolicyIdKey() {
  return ['2020-05-31', '/2020-05-31/continuous-deployment-policy/{Id}', 'PUT'] as const
}

export function usePut20200531ContinuousDeploymentPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200531ContinuousDeploymentPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']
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
              ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['continuous-deployment-policy'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20200531ContinuousDeploymentPolicyIdKey() {
  return ['2020-05-31', '/2020-05-31/continuous-deployment-policy/{Id}', 'DELETE'] as const
}

export function useDelete20200531ContinuousDeploymentPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200531ContinuousDeploymentPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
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
              ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['continuous-deployment-policy'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531DistributionIdKey(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
) {
  return ['2020-05-31', '/2020-05-31/distribution/{Id}', params] as const
}

export function useGet20200531DistributionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31'].distribution(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531DistributionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31'].distribution(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20200531DistributionIdKey() {
  return ['2020-05-31', '/2020-05-31/distribution/{Id}', 'DELETE'] as const
}

export function useDelete20200531DistributionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200531DistributionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']>[1]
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
              ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          .distribution(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531FieldLevelEncryptionIdKey(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0],
) {
  return ['2020-05-31', '/2020-05-31/field-level-encryption/{Id}', params] as const
}

export function useGet20200531FieldLevelEncryptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FieldLevelEncryptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531FieldLevelEncryptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FieldLevelEncryptionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20200531FieldLevelEncryptionIdKey() {
  return ['2020-05-31', '/2020-05-31/field-level-encryption/{Id}', 'DELETE'] as const
}

export function useDelete20200531FieldLevelEncryptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200531FieldLevelEncryptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']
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
              ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531FieldLevelEncryptionProfileIdKey(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0],
) {
  return ['2020-05-31', '/2020-05-31/field-level-encryption-profile/{Id}', params] as const
}

export function useGet20200531FieldLevelEncryptionProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FieldLevelEncryptionProfileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption-profile'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531FieldLevelEncryptionProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FieldLevelEncryptionProfileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption-profile'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20200531FieldLevelEncryptionProfileIdKey() {
  return ['2020-05-31', '/2020-05-31/field-level-encryption-profile/{Id}', 'DELETE'] as const
}

export function useDelete20200531FieldLevelEncryptionProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200531FieldLevelEncryptionProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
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
              ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption-profile'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531KeyGroupIdKey(
  params: Parameters<(typeof client)['2020-05-31']['key-group']>[0],
) {
  return ['2020-05-31', '/2020-05-31/key-group/{Id}', params] as const
}

export function useGet20200531KeyGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['key-group']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531KeyGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['key-group'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531KeyGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['key-group']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531KeyGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['key-group'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20200531KeyGroupIdKey() {
  return ['2020-05-31', '/2020-05-31/key-group/{Id}', 'PUT'] as const
}

export function usePut20200531KeyGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['key-group']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200531KeyGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['key-group'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20200531KeyGroupIdKey() {
  return ['2020-05-31', '/2020-05-31/key-group/{Id}', 'DELETE'] as const
}

export function useDelete20200531KeyGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['key-group']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200531KeyGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['key-group']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['key-group'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531OriginAccessControlIdKey(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0],
) {
  return ['2020-05-31', '/2020-05-31/origin-access-control/{Id}', params] as const
}

export function useGet20200531OriginAccessControlId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginAccessControlIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['origin-access-control'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531OriginAccessControlId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginAccessControlIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['origin-access-control'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20200531OriginAccessControlIdKey() {
  return ['2020-05-31', '/2020-05-31/origin-access-control/{Id}', 'DELETE'] as const
}

export function useDelete20200531OriginAccessControlId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200531OriginAccessControlIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']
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
              ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['origin-access-control'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531OriginRequestPolicyIdKey(
  params: Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0],
) {
  return ['2020-05-31', '/2020-05-31/origin-request-policy/{Id}', params] as const
}

export function useGet20200531OriginRequestPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginRequestPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['origin-request-policy'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531OriginRequestPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginRequestPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['origin-request-policy'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20200531OriginRequestPolicyIdKey() {
  return ['2020-05-31', '/2020-05-31/origin-request-policy/{Id}', 'PUT'] as const
}

export function usePut20200531OriginRequestPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200531OriginRequestPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']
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
              ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['origin-request-policy'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20200531OriginRequestPolicyIdKey() {
  return ['2020-05-31', '/2020-05-31/origin-request-policy/{Id}', 'DELETE'] as const
}

export function useDelete20200531OriginRequestPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200531OriginRequestPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']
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
              ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['origin-request-policy'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531PublicKeyIdKey(
  params: Parameters<(typeof client)['2020-05-31']['public-key']>[0],
) {
  return ['2020-05-31', '/2020-05-31/public-key/{Id}', params] as const
}

export function useGet20200531PublicKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['public-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['public-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531PublicKeyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['public-key'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531PublicKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['public-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['public-key']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531PublicKeyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['public-key'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20200531PublicKeyIdKey() {
  return ['2020-05-31', '/2020-05-31/public-key/{Id}', 'DELETE'] as const
}

export function useDelete20200531PublicKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['public-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200531PublicKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['public-key']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['public-key'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20200531DeleteRealtimeLogConfigIndexKey() {
  return ['2020-05-31', '/2020-05-31/delete-realtime-log-config/', 'POST'] as const
}

export function usePost20200531DeleteRealtimeLogConfigIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['delete-realtime-log-config']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['delete-realtime-log-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['delete-realtime-log-config']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['delete-realtime-log-config']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531DeleteRealtimeLogConfigIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['delete-realtime-log-config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['delete-realtime-log-config']['post']>[0]
        options?: Parameters<(typeof client)['2020-05-31']['delete-realtime-log-config']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-05-31']['delete-realtime-log-config']['post']>[0]
            options?: Parameters<
              (typeof client)['2020-05-31']['delete-realtime-log-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['delete-realtime-log-config'].post(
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

export function getGet20200531ResponseHeadersPolicyIdKey(
  params: Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0],
) {
  return ['2020-05-31', '/2020-05-31/response-headers-policy/{Id}', params] as const
}

export function useGet20200531ResponseHeadersPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531ResponseHeadersPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['response-headers-policy'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531ResponseHeadersPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531ResponseHeadersPolicyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['response-headers-policy'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20200531ResponseHeadersPolicyIdKey() {
  return ['2020-05-31', '/2020-05-31/response-headers-policy/{Id}', 'PUT'] as const
}

export function usePut20200531ResponseHeadersPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200531ResponseHeadersPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']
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
              ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['response-headers-policy'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20200531ResponseHeadersPolicyIdKey() {
  return ['2020-05-31', '/2020-05-31/response-headers-policy/{Id}', 'DELETE'] as const
}

export function useDelete20200531ResponseHeadersPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200531ResponseHeadersPolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']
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
              ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['response-headers-policy'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531StreamingDistributionIdKey(
  params: Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0],
) {
  return ['2020-05-31', '/2020-05-31/streaming-distribution/{Id}', params] as const
}

export function useGet20200531StreamingDistributionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531StreamingDistributionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['streaming-distribution'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531StreamingDistributionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531StreamingDistributionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['streaming-distribution'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20200531StreamingDistributionIdKey() {
  return ['2020-05-31', '/2020-05-31/streaming-distribution/{Id}', 'DELETE'] as const
}

export function useDelete20200531StreamingDistributionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200531StreamingDistributionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']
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
              ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['streaming-distribution'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531FunctionNameDescribeKey(
  params: Parameters<(typeof client)['2020-05-31']['function']>[0],
  options?: Parameters<ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/function/{Name}/describe', params, keyArgs] as const
}

export function useGet20200531FunctionNameDescribe<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['function']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FunctionNameDescribeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .function(params)
          .describe.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531FunctionNameDescribe<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['function']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FunctionNameDescribeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['describe']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .function(params)
          .describe.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200531CachePolicyIdConfigKey(
  params: Parameters<(typeof client)['2020-05-31']['cache-policy']>[0],
) {
  return ['2020-05-31', '/2020-05-31/cache-policy/{Id}/config', params] as const
}

export function useGet20200531CachePolicyIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['cache-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['cache-policy']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531CachePolicyIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['cache-policy'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531CachePolicyIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['cache-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['cache-policy']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531CachePolicyIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['cache-policy']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['cache-policy'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200531OriginAccessIdentityCloudfrontIdConfigKey(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0],
) {
  return [
    '2020-05-31',
    '/2020-05-31/origin-access-identity/cloudfront/{Id}/config',
    params,
  ] as const
}

export function useGet20200531OriginAccessIdentityCloudfrontIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
        >['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
            >['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
      >['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginAccessIdentityCloudfrontIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
            >['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['origin-access-identity']
          .cloudfront(params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531OriginAccessIdentityCloudfrontIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
        >['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
            >['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
      >['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginAccessIdentityCloudfrontIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
            >['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['origin-access-identity']
          .cloudfront(params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20200531OriginAccessIdentityCloudfrontIdConfigKey() {
  return ['2020-05-31', '/2020-05-31/origin-access-identity/cloudfront/{Id}/config', 'PUT'] as const
}

export function usePut20200531OriginAccessIdentityCloudfrontIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
        >['config']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-identity']['cloudfront']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
            >['config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
          >['config']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
          >['config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200531OriginAccessIdentityCloudfrontIdConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
            >['config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
          >['config']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
          >['config']['put']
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
                (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
              >['config']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['origin-access-identity']['cloudfront']
              >['config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['origin-access-identity']
          .cloudfront(params)
          .config.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531ContinuousDeploymentPolicyIdConfigKey(
  params: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0],
) {
  return ['2020-05-31', '/2020-05-31/continuous-deployment-policy/{Id}/config', params] as const
}

export function useGet20200531ContinuousDeploymentPolicyIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['continuous-deployment-policy']
            >['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531ContinuousDeploymentPolicyIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['continuous-deployment-policy']
            >['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['continuous-deployment-policy'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531ContinuousDeploymentPolicyIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['continuous-deployment-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['continuous-deployment-policy']
            >['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['continuous-deployment-policy']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531ContinuousDeploymentPolicyIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['continuous-deployment-policy']
            >['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['continuous-deployment-policy'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200531DistributionIdConfigKey(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
) {
  return ['2020-05-31', '/2020-05-31/distribution/{Id}/config', params] as const
}

export function useGet20200531DistributionIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distribution(params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531DistributionIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distribution(params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20200531DistributionIdConfigKey() {
  return ['2020-05-31', '/2020-05-31/distribution/{Id}/config', 'PUT'] as const
}

export function usePut20200531DistributionIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200531DistributionIdConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']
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
              ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          .distribution(params)
          .config.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531FieldLevelEncryptionIdConfigKey(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0],
) {
  return ['2020-05-31', '/2020-05-31/field-level-encryption/{Id}/config', params] as const
}

export function useGet20200531FieldLevelEncryptionIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FieldLevelEncryptionIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531FieldLevelEncryptionIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FieldLevelEncryptionIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20200531FieldLevelEncryptionIdConfigKey() {
  return ['2020-05-31', '/2020-05-31/field-level-encryption/{Id}/config', 'PUT'] as const
}

export function usePut20200531FieldLevelEncryptionIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200531FieldLevelEncryptionIdConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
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
              ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['field-level-encryption']>['config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption'](params)
          .config.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531FieldLevelEncryptionProfileIdConfigKey(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0],
) {
  return ['2020-05-31', '/2020-05-31/field-level-encryption-profile/{Id}/config', params] as const
}

export function useGet20200531FieldLevelEncryptionProfileIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['field-level-encryption-profile']
            >['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FieldLevelEncryptionProfileIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['field-level-encryption-profile']
            >['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption-profile'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531FieldLevelEncryptionProfileIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['field-level-encryption-profile']
            >['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FieldLevelEncryptionProfileIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['field-level-encryption-profile']
            >['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption-profile'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20200531FieldLevelEncryptionProfileIdConfigKey() {
  return ['2020-05-31', '/2020-05-31/field-level-encryption-profile/{Id}/config', 'PUT'] as const
}

export function usePut20200531FieldLevelEncryptionProfileIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['field-level-encryption-profile']>['config']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['field-level-encryption-profile']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['field-level-encryption-profile']
            >['config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['field-level-encryption-profile']
          >['config']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['field-level-encryption-profile']
          >['config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200531FieldLevelEncryptionProfileIdConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['field-level-encryption-profile']
            >['config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['field-level-encryption-profile']
          >['config']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2020-05-31']['field-level-encryption-profile']
          >['config']['put']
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
                (typeof client)['2020-05-31']['field-level-encryption-profile']
              >['config']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['field-level-encryption-profile']
              >['config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['field-level-encryption-profile'](params)
          .config.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531FunctionNameKey(
  params: Parameters<(typeof client)['2020-05-31']['function']>[0],
  options?: Parameters<ReturnType<(typeof client)['2020-05-31']['function']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/function/{Name}', params, keyArgs] as const
}

export function useGet20200531FunctionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['function']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['function']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FunctionNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31'].function(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531FunctionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['function']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['function']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531FunctionNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31'].function(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200531DistributionDistributionIdInvalidationIdKey(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']>[0],
) {
  return [
    '2020-05-31',
    '/2020-05-31/distribution/{DistributionId}/invalidation/{Id}',
    params,
    params2,
  ] as const
}

export function useGet20200531DistributionDistributionIdInvalidationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionDistributionIdInvalidationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distribution(params)
          .invalidation(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531DistributionDistributionIdInvalidationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionDistributionIdInvalidationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-05-31']['distribution']>['invalidation']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distribution(params)
          .invalidation(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200531KeyGroupIdConfigKey(
  params: Parameters<(typeof client)['2020-05-31']['key-group']>[0],
) {
  return ['2020-05-31', '/2020-05-31/key-group/{Id}/config', params] as const
}

export function useGet20200531KeyGroupIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['key-group']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531KeyGroupIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['key-group'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531KeyGroupIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['key-group']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-05-31']['key-group']>['config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531KeyGroupIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['key-group']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['key-group'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200531OriginAccessControlIdConfigKey(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0],
) {
  return ['2020-05-31', '/2020-05-31/origin-access-control/{Id}/config', params] as const
}

export function useGet20200531OriginAccessControlIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginAccessControlIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['origin-access-control'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531OriginAccessControlIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginAccessControlIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['origin-access-control'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20200531OriginAccessControlIdConfigKey() {
  return ['2020-05-31', '/2020-05-31/origin-access-control/{Id}/config', 'PUT'] as const
}

export function usePut20200531OriginAccessControlIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-access-control']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200531OriginAccessControlIdConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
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
              ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['origin-access-control']>['config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['origin-access-control'](params)
          .config.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531OriginRequestPolicyIdConfigKey(
  params: Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0],
) {
  return ['2020-05-31', '/2020-05-31/origin-request-policy/{Id}/config', params] as const
}

export function useGet20200531OriginRequestPolicyIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginRequestPolicyIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['origin-request-policy'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531OriginRequestPolicyIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['origin-request-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531OriginRequestPolicyIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['origin-request-policy']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['origin-request-policy'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200531PublicKeyIdConfigKey(
  params: Parameters<(typeof client)['2020-05-31']['public-key']>[0],
) {
  return ['2020-05-31', '/2020-05-31/public-key/{Id}/config', params] as const
}

export function useGet20200531PublicKeyIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['public-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531PublicKeyIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['public-key'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531PublicKeyIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['public-key']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531PublicKeyIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['public-key'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20200531PublicKeyIdConfigKey() {
  return ['2020-05-31', '/2020-05-31/public-key/{Id}/config', 'PUT'] as const
}

export function usePut20200531PublicKeyIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['public-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200531PublicKeyIdConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']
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
              ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['public-key']>['config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['public-key'](params)
          .config.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20200531GetRealtimeLogConfigIndexKey() {
  return ['2020-05-31', '/2020-05-31/get-realtime-log-config/', 'POST'] as const
}

export function usePost20200531GetRealtimeLogConfigIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['get-realtime-log-config']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['get-realtime-log-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['get-realtime-log-config']['post']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['get-realtime-log-config']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531GetRealtimeLogConfigIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['get-realtime-log-config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['get-realtime-log-config']['post']>[0]
        options?: Parameters<(typeof client)['2020-05-31']['get-realtime-log-config']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-05-31']['get-realtime-log-config']['post']>[0]
            options?: Parameters<
              (typeof client)['2020-05-31']['get-realtime-log-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['get-realtime-log-config'].post(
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

export function getGet20200531ResponseHeadersPolicyIdConfigKey(
  params: Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0],
) {
  return ['2020-05-31', '/2020-05-31/response-headers-policy/{Id}/config', params] as const
}

export function useGet20200531ResponseHeadersPolicyIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531ResponseHeadersPolicyIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['response-headers-policy'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531ResponseHeadersPolicyIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['response-headers-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531ResponseHeadersPolicyIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['response-headers-policy']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['response-headers-policy'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200531StreamingDistributionIdConfigKey(
  params: Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0],
) {
  return ['2020-05-31', '/2020-05-31/streaming-distribution/{Id}/config', params] as const
}

export function useGet20200531StreamingDistributionIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531StreamingDistributionIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['streaming-distribution'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531StreamingDistributionIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531StreamingDistributionIdConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          ['streaming-distribution'](params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20200531StreamingDistributionIdConfigKey() {
  return ['2020-05-31', '/2020-05-31/streaming-distribution/{Id}/config', 'PUT'] as const
}

export function usePut20200531StreamingDistributionIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['streaming-distribution']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200531StreamingDistributionIdConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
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
              ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-05-31']['streaming-distribution']>['config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          ['streaming-distribution'](params)
          .config.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200531ConflictingAliasDistributionIdAliasKey(
  options: Parameters<
    (typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/conflicting-alias#DistributionId&Alias', keyArgs] as const
}

export function useGet20200531ConflictingAliasDistributionIdAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531ConflictingAliasDistributionIdAliasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['conflicting-alias#DistributionId&Alias'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531ConflictingAliasDistributionIdAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531ConflictingAliasDistributionIdAliasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2020-05-31']['conflicting-alias#DistributionId&Alias']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-05-31']['conflicting-alias#DistributionId&Alias'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200531DistributionsByCachePolicyIdCachePolicyIdKey(
  params: Parameters<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-05-31',
    '/2020-05-31/distributionsByCachePolicyId/{CachePolicyId}',
    params,
    keyArgs,
  ] as const
}

export function useGet20200531DistributionsByCachePolicyIdCachePolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionsByCachePolicyIdCachePolicyIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distributionsByCachePolicyId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531DistributionsByCachePolicyIdCachePolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionsByCachePolicyIdCachePolicyIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['distributionsByCachePolicyId']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distributionsByCachePolicyId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200531DistributionsByKeyGroupIdKeyGroupIdKey(
  params: Parameters<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-05-31',
    '/2020-05-31/distributionsByKeyGroupId/{KeyGroupId}',
    params,
    keyArgs,
  ] as const
}

export function useGet20200531DistributionsByKeyGroupIdKeyGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionsByKeyGroupIdKeyGroupIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distributionsByKeyGroupId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531DistributionsByKeyGroupIdKeyGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionsByKeyGroupIdKeyGroupIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByKeyGroupId']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distributionsByKeyGroupId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyIdKey(
  params: Parameters<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-05-31',
    '/2020-05-31/distributionsByOriginRequestPolicyId/{OriginRequestPolicyId}',
    params,
    keyArgs,
  ] as const
}

export function useGet20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyIdKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distributionsByOriginRequestPolicyId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyIdKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['distributionsByOriginRequestPolicyId']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distributionsByOriginRequestPolicyId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531DistributionsByRealtimeLogConfigIndexKey() {
  return ['2020-05-31', '/2020-05-31/distributionsByRealtimeLogConfig/', 'POST'] as const
}

export function usePost20200531DistributionsByRealtimeLogConfigIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']>[0]
      options?: Parameters<
        (typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531DistributionsByRealtimeLogConfigIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']
        >[0]
        options?: Parameters<
          (typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']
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
              (typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2020-05-31']['distributionsByRealtimeLogConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31'].distributionsByRealtimeLogConfig.post(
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

export function getGet20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyIdKey(
  params: Parameters<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-05-31',
    '/2020-05-31/distributionsByResponseHeadersPolicyId/{ResponseHeadersPolicyId}',
    params,
    keyArgs,
  ] as const
}

export function useGet20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyIdKey(
            params,
            clientOptions,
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
              (typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distributionsByResponseHeadersPolicyId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyIdKey(
            params,
            clientOptions,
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
              (typeof client)['2020-05-31']['distributionsByResponseHeadersPolicyId']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distributionsByResponseHeadersPolicyId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200531DistributionsByWebACLIdWebACLIdKey(
  params: Parameters<(typeof client)['2020-05-31']['distributionsByWebACLId']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/distributionsByWebACLId/{WebACLId}', params, keyArgs] as const
}

export function useGet20200531DistributionsByWebACLIdWebACLId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distributionsByWebACLId']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionsByWebACLIdWebACLIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distributionsByWebACLId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531DistributionsByWebACLIdWebACLId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distributionsByWebACLId']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531DistributionsByWebACLIdWebACLIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['distributionsByWebACLId']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']
          .distributionsByWebACLId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200531TaggingResourceKey(
  options: Parameters<(typeof client)['2020-05-31']['tagging#Resource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-05-31', '/2020-05-31/tagging#Resource', keyArgs] as const
}

export function useGet20200531TaggingResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['tagging#Resource']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['tagging#Resource']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2020-05-31']['tagging#Resource']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531TaggingResourceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['tagging#Resource']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['tagging#Resource'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200531TaggingResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['tagging#Resource']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['tagging#Resource']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2020-05-31']['tagging#Resource']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200531TaggingResourceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['tagging#Resource']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-05-31']['tagging#Resource'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200531FunctionNamePublishIfMatchKey() {
  return ['2020-05-31', '/2020-05-31/function/{Name}/publish#If-Match', 'POST'] as const
}

export function usePost20200531FunctionNamePublishIfMatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['function']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531FunctionNamePublishIfMatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']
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
              ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['2020-05-31']['function']>['publish#If-Match']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          .function(params)
          ['publish#If-Match'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20200531TaggingOperationTagResourceKey() {
  return ['2020-05-31', '/2020-05-31/tagging#Operation=Tag&Resource', 'POST'] as const
}

export function usePost20200531TaggingOperationTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']>[0]
      options: Parameters<
        (typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531TaggingOperationTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']>[0]
        options: Parameters<
          (typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']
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
              (typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']
            >[0]
            options: Parameters<
              (typeof client)['2020-05-31']['tagging#Operation=Tag&Resource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['tagging#Operation=Tag&Resource'].post(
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

export function getPost20200531FunctionNameTestIfMatchKey() {
  return ['2020-05-31', '/2020-05-31/function/{Name}/test#If-Match', 'POST'] as const
}

export function usePost20200531FunctionNameTestIfMatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['function']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531FunctionNameTestIfMatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']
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
              ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['2020-05-31']['function']>['test#If-Match']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          .function(params)
          ['test#If-Match'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20200531TaggingOperationUntagResourceKey() {
  return ['2020-05-31', '/2020-05-31/tagging#Operation=Untag&Resource', 'POST'] as const
}

export function usePost20200531TaggingOperationUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']>[0]
      options: Parameters<
        (typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200531TaggingOperationUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']
        >[0]
        options: Parameters<
          (typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']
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
              (typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']
            >[0]
            options: Parameters<
              (typeof client)['2020-05-31']['tagging#Operation=Untag&Resource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['tagging#Operation=Untag&Resource'].post(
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

export function getPut20200531DistributionIdPromoteStagingConfigKey() {
  return ['2020-05-31', '/2020-05-31/distribution/{Id}/promote-staging-config', 'PUT'] as const
}

export function usePut20200531DistributionIdPromoteStagingConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-05-31']['distribution']>['promote-staging-config']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-05-31']['distribution']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['distribution']
            >['promote-staging-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['promote-staging-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['promote-staging-config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200531DistributionIdPromoteStagingConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2020-05-31']['distribution']
            >['promote-staging-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['promote-staging-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-05-31']['distribution']>['promote-staging-config']['put']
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
                (typeof client)['2020-05-31']['distribution']
              >['promote-staging-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2020-05-31']['distribution']
              >['promote-staging-config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']
          .distribution(params)
          ['promote-staging-config'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPut20200531RealtimeLogConfigIndexKey() {
  return ['2020-05-31', '/2020-05-31/realtime-log-config/', 'PUT'] as const
}

export function usePut20200531RealtimeLogConfigIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['put']>[0]
      options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200531RealtimeLogConfigIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-05-31']['realtime-log-config']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['put']>[0]
        options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['put']>[0]
            options?: Parameters<(typeof client)['2020-05-31']['realtime-log-config']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-05-31']['realtime-log-config'].put(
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
