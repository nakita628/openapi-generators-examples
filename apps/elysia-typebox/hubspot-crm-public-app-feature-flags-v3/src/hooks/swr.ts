import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getFeatureFlagsKey() {
  return ['feature-flags'] as const
}

export function getGetFeatureFlags202609AppIdFlagsAllKey(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
) {
  return ['feature-flags', '/feature-flags/2026-09/{appId}/flags/all', params] as const
}

export function useGetFeatureFlags202609AppIdFlagsAll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']['all']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']['all']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeatureFlags202609AppIdFlagsAllKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']['all']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](params)
          .flags.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFeatureFlags202609AppIdFlagsAll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']['all']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']['all']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeatureFlags202609AppIdFlagsAllKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']['all']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](params)
          .flags.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFeatureFlags202609AppIdFlagsFlagNameKey(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0],
) {
  return [
    'feature-flags',
    '/feature-flags/2026-09/{appId}/flags/{flagName}',
    params,
    params2,
  ] as const
}

export function useGetFeatureFlags202609AppIdFlagsFlagName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeatureFlags202609AppIdFlagsFlagNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](params)
          .flags(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFeatureFlags202609AppIdFlagsFlagName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeatureFlags202609AppIdFlagsFlagNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](params)
          .flags(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFeatureFlags202609AppIdFlagsFlagNameKey() {
  return ['feature-flags', '/feature-flags/2026-09/{appId}/flags/{flagName}', 'PUT'] as const
}

export function usePutFeatureFlags202609AppIdFlagsFlagName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFeatureFlags202609AppIdFlagsFlagNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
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
              ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](params)
          .flags(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFeatureFlags202609AppIdFlagsFlagNameKey() {
  return ['feature-flags', '/feature-flags/2026-09/{appId}/flags/{flagName}', 'DELETE'] as const
}

export function useDeleteFeatureFlags202609AppIdFlagsFlagName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFeatureFlags202609AppIdFlagsFlagNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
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
              ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](params)
          .flags(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFeatureFlags202609AppIdFlagsFlagNamePortalsKey(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'feature-flags',
    '/feature-flags/2026-09/{appId}/flags/{flagName}/portals',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetFeatureFlags202609AppIdFlagsFlagNamePortals<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
        >['portals']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
            >['portals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeatureFlags202609AppIdFlagsFlagNamePortalsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
            >['portals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](params)
          .flags(params2)
          .portals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFeatureFlags202609AppIdFlagsFlagNamePortals<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
        >['portals']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
            >['portals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeatureFlags202609AppIdFlagsFlagNamePortalsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
            >['portals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](params)
          .flags(params2)
          .portals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDeleteKey() {
  return [
    'feature-flags',
    '/feature-flags/2026-09/{appId}/flags/{flagName}/portals/batch/delete',
    'POST',
  ] as const
}

export function usePostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDelete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
        >['portals']['batch']['delete']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
            >['portals']['batch']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
          >['portals']['batch']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
          >['portals']['batch']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
            >['portals']['batch']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
          >['portals']['batch']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
          >['portals']['batch']['delete']['post']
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
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']['batch']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']['batch']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](params)
          .flags(params2)
          .portals.batch.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsertKey() {
  return [
    'feature-flags',
    '/feature-flags/2026-09/{appId}/flags/{flagName}/portals/batch/upsert',
    'POST',
  ] as const
}

export function usePostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
        >['portals']['batch']['upsert']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
            >['portals']['batch']['upsert']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
          >['portals']['batch']['upsert']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
          >['portals']['batch']['upsert']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
            >['portals']['batch']['upsert']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
          >['portals']['batch']['upsert']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
          >['portals']['batch']['upsert']['post']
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
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']['batch']['upsert']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']['batch']['upsert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](params)
          .flags(params2)
          .portals.batch.upsert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdKey(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
  >[0],
) {
  return [
    'feature-flags',
    '/feature-flags/2026-09/{appId}/flags/{flagName}/portals/{portalId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](params)
          .flags(params2)
          .portals(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](params)
          .flags(params2)
          .portals(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdKey() {
  return [
    'feature-flags',
    '/feature-flags/2026-09/{appId}/flags/{flagName}/portals/{portalId}',
    'PUT',
  ] as const
}

export function usePutFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
          >['put']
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
                ReturnType<
                  ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                >['portals']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                >['portals']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](params)
          .flags(params2)
          .portals(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdKey() {
  return [
    'feature-flags',
    '/feature-flags/2026-09/{appId}/flags/{flagName}/portals/{portalId}',
    'DELETE',
  ] as const
}

export function useDeleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['feature-flags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']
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
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
              >['portals']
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
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']>['portals']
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
                ReturnType<
                  ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                >['portals']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['feature-flags']['2026-09']>['flags']
                >['portals']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['feature-flags']
          ['2026-09'](params)
          .flags(params2)
          .portals(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
