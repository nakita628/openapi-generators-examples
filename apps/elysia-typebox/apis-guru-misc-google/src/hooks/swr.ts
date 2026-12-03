import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV3Key() {
  return ['v3'] as const
}

export function getPostV3AccountHotelsSetLiveOnGoogleKey() {
  return ['v3', '/v3/{account}/hotels:setLiveOnGoogle', 'POST'] as const
}

export function usePostV3AccountHotelsSetLiveOnGoogle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3AccountHotelsSetLiveOnGoogleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['hotels:setLiveOnGoogle']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3(params)
          ['hotels:setLiveOnGoogle'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3NameKey(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{name}', params, keyArgs] as const
}

export function useGetV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3NameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3NameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV3NameKey() {
  return ['v3', '/v3/{name}', 'DELETE'] as const
}

export function useDeleteV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v3>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV3NameKey() {
  return ['v3', '/v3/{name}', 'PATCH'] as const
}

export function usePatchV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV3NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3NameFreeBookingLinksReportViewsQueryKey(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{name}/freeBookingLinksReportViews:query', params, keyArgs] as const
}

export function useGetV3NameFreeBookingLinksReportViewsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3NameFreeBookingLinksReportViewsQueryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3(params)
          ['freeBookingLinksReportViews:query'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3NameFreeBookingLinksReportViewsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3NameFreeBookingLinksReportViewsQueryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v3>['freeBookingLinksReportViews:query']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3(params)
          ['freeBookingLinksReportViews:query'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3NameParticipationReportViewsQueryKey(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['participationReportViews:query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{name}/participationReportViews:query', params, keyArgs] as const
}

export function useGetV3NameParticipationReportViewsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['participationReportViews:query']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3NameParticipationReportViewsQueryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3(params)
          ['participationReportViews:query'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3NameParticipationReportViewsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['participationReportViews:query']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3NameParticipationReportViewsQueryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['participationReportViews:query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3(params)
          ['participationReportViews:query'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3NamePropertyPerformanceReportViewsQueryKey(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<
    ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{name}/propertyPerformanceReportViews:query', params, keyArgs] as const
}

export function useGetV3NamePropertyPerformanceReportViewsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3NamePropertyPerformanceReportViewsQueryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3(params)
          ['propertyPerformanceReportViews:query'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3NamePropertyPerformanceReportViewsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3NamePropertyPerformanceReportViewsQueryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v3>['propertyPerformanceReportViews:query']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3(params)
          ['propertyPerformanceReportViews:query'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3ParentAccountLinksKey(params: Parameters<typeof client.v3>[0]) {
  return ['v3', '/v3/{parent}/accountLinks', params] as const
}

export function useGetV3ParentAccountLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['accountLinks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentAccountLinksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).accountLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3ParentAccountLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['accountLinks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentAccountLinksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).accountLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3ParentAccountLinksKey() {
  return ['v3', '/v3/{parent}/accountLinks', 'POST'] as const
}

export function usePostV3ParentAccountLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['accountLinks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['accountLinks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3ParentAccountLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['accountLinks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['accountLinks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['accountLinks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3>['accountLinks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['accountLinks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3(params).accountLinks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3ParentBrandsKey(params: Parameters<typeof client.v3>[0]) {
  return ['v3', '/v3/{parent}/brands', params] as const
}

export function useGetV3ParentBrands<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['brands']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentBrandsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).brands.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3ParentBrands<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['brands']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentBrandsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).brands.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3ParentBrandsKey() {
  return ['v3', '/v3/{parent}/brands', 'POST'] as const
}

export function usePostV3ParentBrands<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['brands']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['brands']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3ParentBrandsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['brands']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['brands']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['brands']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3>['brands']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['brands']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3(params).brands.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3ParentHotelViewsKey(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['hotelViews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/hotelViews', params, keyArgs] as const
}

export function useGetV3ParentHotelViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['hotelViews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentHotelViewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).hotelViews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3ParentHotelViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['hotelViews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentHotelViewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).hotelViews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3ParentHotelViewsSummarizeKey(params: Parameters<typeof client.v3>[0]) {
  return ['v3', '/v3/{parent}/hotelViews:summarize', params] as const
}

export function useGetV3ParentHotelViewsSummarize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentHotelViewsSummarizeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params)['hotelViews:summarize'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3ParentHotelViewsSummarize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentHotelViewsSummarizeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['hotelViews:summarize']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params)['hotelViews:summarize'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3ParentIconsKey(params: Parameters<typeof client.v3>[0]) {
  return ['v3', '/v3/{parent}/icons', params] as const
}

export function useGetV3ParentIcons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['icons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentIconsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).icons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3ParentIcons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['icons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentIconsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).icons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3ParentIconsKey() {
  return ['v3', '/v3/{parent}/icons', 'POST'] as const
}

export function usePostV3ParentIcons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['icons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['icons']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3ParentIconsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['icons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['icons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['icons']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3>['icons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['icons']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3(params).icons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3ParentListingsVerifyKey() {
  return ['v3', '/v3/{parent}/listings:verify', 'POST'] as const
}

export function usePostV3ParentListingsVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['listings:verify']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['listings:verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['listings:verify']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['listings:verify']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3ParentListingsVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['listings:verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['listings:verify']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['listings:verify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3>['listings:verify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['listings:verify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3(params)
          ['listings:verify'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3ParentPriceAccuracyViewsKey(params: Parameters<typeof client.v3>[0]) {
  return ['v3', '/v3/{parent}/priceAccuracyViews', params] as const
}

export function useGetV3ParentPriceAccuracyViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentPriceAccuracyViewsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).priceAccuracyViews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3ParentPriceAccuracyViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentPriceAccuracyViewsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).priceAccuracyViews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3ParentPriceAccuracyViewsSummarizeKey(
  params: Parameters<typeof client.v3>[0],
) {
  return ['v3', '/v3/{parent}/priceAccuracyViews:summarize', params] as const
}

export function useGetV3ParentPriceAccuracyViewsSummarize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentPriceAccuracyViewsSummarizeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3(params)
          ['priceAccuracyViews:summarize'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3ParentPriceAccuracyViewsSummarize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentPriceAccuracyViewsSummarizeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceAccuracyViews:summarize']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3(params)
          ['priceAccuracyViews:summarize'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3ParentPriceCoverageViewsKey(params: Parameters<typeof client.v3>[0]) {
  return ['v3', '/v3/{parent}/priceCoverageViews', params] as const
}

export function useGetV3ParentPriceCoverageViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['priceCoverageViews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentPriceCoverageViewsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).priceCoverageViews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3ParentPriceCoverageViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['priceCoverageViews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentPriceCoverageViewsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).priceCoverageViews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3ParentPriceCoverageViewsLatestKey(params: Parameters<typeof client.v3>[0]) {
  return ['v3', '/v3/{parent}/priceCoverageViews:latest', params] as const
}

export function useGetV3ParentPriceCoverageViewsLatest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentPriceCoverageViewsLatestKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3(params)
          ['priceCoverageViews:latest'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3ParentPriceCoverageViewsLatest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentPriceCoverageViewsLatestKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['priceCoverageViews:latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3(params)
          ['priceCoverageViews:latest'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3ParentReconciliationReportsKey(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/reconciliationReports', params, keyArgs] as const
}

export function useGetV3ParentReconciliationReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentReconciliationReportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).reconciliationReports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3ParentReconciliationReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3ParentReconciliationReportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3(params).reconciliationReports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3ParentReconciliationReportsKey() {
  return ['v3', '/v3/{parent}/reconciliationReports', 'POST'] as const
}

export function usePostV3ParentReconciliationReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3ParentReconciliationReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['reconciliationReports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3(params)
          .reconciliationReports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3ParentReconciliationReportsValidateKey() {
  return ['v3', '/v3/{parent}/reconciliationReports:validate', 'POST'] as const
}

export function usePostV3ParentReconciliationReportsValidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3>['reconciliationReports:validate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports:validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['reconciliationReports:validate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v3>['reconciliationReports:validate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3ParentReconciliationReportsValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3>['reconciliationReports:validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3>['reconciliationReports:validate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v3>['reconciliationReports:validate']['post']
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
              ReturnType<typeof client.v3>['reconciliationReports:validate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v3>['reconciliationReports:validate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3(params)
          ['reconciliationReports:validate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
