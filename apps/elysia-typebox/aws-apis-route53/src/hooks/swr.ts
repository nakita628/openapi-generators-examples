import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_20130401Key() {
  return ['2013-04-01'] as const
}

export function getPost20130401KeysigningkeyHostedZoneIdNameActivateKey() {
  return ['2013-04-01', '/2013-04-01/keysigningkey/{HostedZoneId}/{Name}/activate', 'POST'] as const
}

export function usePost20130401KeysigningkeyHostedZoneIdNameActivate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['activate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['keysigningkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
            >['activate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['activate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401KeysigningkeyHostedZoneIdNameActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
            >['activate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['activate']['post']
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
                ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
              >['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
              >['activate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .keysigningkey(params)(params2)
          .activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20130401HostedzoneIdAssociatevpcKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/associatevpc', 'POST'] as const
}

export function usePost20130401HostedzoneIdAssociatevpc<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401HostedzoneIdAssociatevpcKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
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
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(params)
          .associatevpc.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20130401CidrcollectionCidrCollectionIdKey(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/cidrcollection/{CidrCollectionId}', params, keyArgs] as const
}

export function useGet20130401CidrcollectionCidrCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401CidrcollectionCidrCollectionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].cidrcollection(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401CidrcollectionCidrCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401CidrcollectionCidrCollectionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].cidrcollection(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20130401CidrcollectionCidrCollectionIdKey() {
  return ['2013-04-01', '/2013-04-01/cidrcollection/{CidrCollectionId}', 'POST'] as const
}

export function usePost20130401CidrcollectionCidrCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401CidrcollectionCidrCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .cidrcollection(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20130401CidrcollectionCidrCollectionIdKey() {
  return ['2013-04-01', '/2013-04-01/cidrcollection/{CidrCollectionId}', 'DELETE'] as const
}

export function useDelete20130401CidrcollectionCidrCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20130401CidrcollectionCidrCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']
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
              ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .cidrcollection(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20130401HostedzoneIdRrsetIndexKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/rrset/', 'POST'] as const
}

export function usePost20130401HostedzoneIdRrsetIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401HostedzoneIdRrsetIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']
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
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(params)
          .rrset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20130401TagsResourceTypeResourceIdKey(
  params: Parameters<(typeof client)['2013-04-01']['tags']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>>[0],
) {
  return ['2013-04-01', '/2013-04-01/tags/{ResourceType}/{ResourceId}', params, params2] as const
}

export function useGet20130401TagsResourceTypeResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['tags']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TagsResourceTypeResourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].tags(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401TagsResourceTypeResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['tags']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TagsResourceTypeResourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].tags(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20130401TagsResourceTypeResourceIdKey() {
  return ['2013-04-01', '/2013-04-01/tags/{ResourceType}/{ResourceId}', 'POST'] as const
}

export function usePost20130401TagsResourceTypeResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['tags']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401TagsResourceTypeResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']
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
              ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .tags(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20130401CidrcollectionKey(
  options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/cidrcollection', keyArgs] as const
}

export function useGet20130401Cidrcollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401CidrcollectionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].cidrcollection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401Cidrcollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401CidrcollectionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].cidrcollection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20130401CidrcollectionKey() {
  return ['2013-04-01', '/2013-04-01/cidrcollection', 'POST'] as const
}

export function usePost20130401Cidrcollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2013-04-01']['cidrcollection']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401CidrcollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2013-04-01']['cidrcollection']['post']>[0]
        options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2013-04-01']['cidrcollection']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01'].cidrcollection.post(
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

export function getGet20130401HealthcheckKey(
  options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/healthcheck', keyArgs] as const
}

export function useGet20130401Healthcheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HealthcheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].healthcheck.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401Healthcheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HealthcheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].healthcheck.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20130401HealthcheckKey() {
  return ['2013-04-01', '/2013-04-01/healthcheck', 'POST'] as const
}

export function usePost20130401Healthcheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2013-04-01']['healthcheck']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401HealthcheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2013-04-01']['healthcheck']['post']>[0]
        options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2013-04-01']['healthcheck']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01'].healthcheck.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20130401HostedzoneKey(
  options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/hostedzone', keyArgs] as const
}

export function useGet20130401Hostedzone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzoneKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].hostedzone.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401Hostedzone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzoneKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].hostedzone.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20130401HostedzoneKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone', 'POST'] as const
}

export function usePost20130401Hostedzone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2013-04-01']['hostedzone']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401HostedzoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2013-04-01']['hostedzone']['post']>[0]
        options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2013-04-01']['hostedzone']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01'].hostedzone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20130401KeysigningkeyKey() {
  return ['2013-04-01', '/2013-04-01/keysigningkey', 'POST'] as const
}

export function usePost20130401Keysigningkey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['keysigningkey']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['keysigningkey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2013-04-01']['keysigningkey']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['keysigningkey']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401KeysigningkeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['keysigningkey']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2013-04-01']['keysigningkey']['post']>[0]
        options?: Parameters<(typeof client)['2013-04-01']['keysigningkey']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2013-04-01']['keysigningkey']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['keysigningkey']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01'].keysigningkey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20130401QueryloggingconfigKey(
  options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/queryloggingconfig', keyArgs] as const
}

export function useGet20130401Queryloggingconfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401QueryloggingconfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].queryloggingconfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401Queryloggingconfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401QueryloggingconfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].queryloggingconfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20130401QueryloggingconfigKey() {
  return ['2013-04-01', '/2013-04-01/queryloggingconfig', 'POST'] as const
}

export function usePost20130401Queryloggingconfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401QueryloggingconfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['post']>[0]
        options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01'].queryloggingconfig.post(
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

export function getGet20130401DelegationsetKey(
  options?: Parameters<(typeof client)['2013-04-01']['delegationset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/delegationset', keyArgs] as const
}

export function useGet20130401Delegationset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['delegationset']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401DelegationsetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].delegationset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401Delegationset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['delegationset']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401DelegationsetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].delegationset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20130401DelegationsetKey() {
  return ['2013-04-01', '/2013-04-01/delegationset', 'POST'] as const
}

export function usePost20130401Delegationset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2013-04-01']['delegationset']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['delegationset']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401DelegationsetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2013-04-01']['delegationset']['post']>[0]
        options?: Parameters<(typeof client)['2013-04-01']['delegationset']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2013-04-01']['delegationset']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['delegationset']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01'].delegationset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20130401TrafficpolicyKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicy', 'POST'] as const
}

export function usePost20130401Trafficpolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2013-04-01']['trafficpolicy']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['trafficpolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401TrafficpolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2013-04-01']['trafficpolicy']['post']>[0]
        options?: Parameters<(typeof client)['2013-04-01']['trafficpolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2013-04-01']['trafficpolicy']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['trafficpolicy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01'].trafficpolicy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20130401TrafficpolicyinstanceKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstance', 'POST'] as const
}

export function usePost20130401Trafficpolicyinstance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401TrafficpolicyinstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>[0]
        options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01'].trafficpolicyinstance.post(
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

export function getPost20130401TrafficpolicyIdKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicy/{Id}', 'POST'] as const
}

export function usePost20130401TrafficpolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401TrafficpolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .trafficpolicy(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20130401HostedzoneIdAuthorizevpcassociationKey(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2013-04-01',
    '/2013-04-01/hostedzone/{Id}/authorizevpcassociation',
    params,
    keyArgs,
  ] as const
}

export function useGet20130401HostedzoneIdAuthorizevpcassociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2013-04-01']['hostedzone']
            >['authorizevpcassociation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzoneIdAuthorizevpcassociationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2013-04-01']['hostedzone']
            >['authorizevpcassociation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(params)
          .authorizevpcassociation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401HostedzoneIdAuthorizevpcassociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2013-04-01']['hostedzone']
            >['authorizevpcassociation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzoneIdAuthorizevpcassociationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2013-04-01']['hostedzone']
            >['authorizevpcassociation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(params)
          .authorizevpcassociation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20130401HostedzoneIdAuthorizevpcassociationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/authorizevpcassociation', 'POST'] as const
}

export function usePost20130401HostedzoneIdAuthorizevpcassociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2013-04-01']['hostedzone']
            >['authorizevpcassociation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401HostedzoneIdAuthorizevpcassociationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2013-04-01']['hostedzone']
            >['authorizevpcassociation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['post']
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
                (typeof client)['2013-04-01']['hostedzone']
              >['authorizevpcassociation']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2013-04-01']['hostedzone']
              >['authorizevpcassociation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(params)
          .authorizevpcassociation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20130401KeysigningkeyHostedZoneIdNameDeactivateKey() {
  return [
    '2013-04-01',
    '/2013-04-01/keysigningkey/{HostedZoneId}/{Name}/deactivate',
    'POST',
  ] as const
}

export function usePost20130401KeysigningkeyHostedZoneIdNameDeactivate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['deactivate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['keysigningkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
            >['deactivate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
          >['deactivate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
          >['deactivate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401KeysigningkeyHostedZoneIdNameDeactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
            >['deactivate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
          >['deactivate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
          >['deactivate']['post']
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
                ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
              >['deactivate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
              >['deactivate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .keysigningkey(params)(params2)
          .deactivate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20130401HealthcheckHealthCheckIdKey(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
) {
  return ['2013-04-01', '/2013-04-01/healthcheck/{HealthCheckId}', params] as const
}

export function useGet20130401HealthcheckHealthCheckId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HealthcheckHealthCheckIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].healthcheck(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401HealthcheckHealthCheckId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HealthcheckHealthCheckIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].healthcheck(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20130401HealthcheckHealthCheckIdKey() {
  return ['2013-04-01', '/2013-04-01/healthcheck/{HealthCheckId}', 'POST'] as const
}

export function usePost20130401HealthcheckHealthCheckId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401HealthcheckHealthCheckIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .healthcheck(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20130401HealthcheckHealthCheckIdKey() {
  return ['2013-04-01', '/2013-04-01/healthcheck/{HealthCheckId}', 'DELETE'] as const
}

export function useDelete20130401HealthcheckHealthCheckId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20130401HealthcheckHealthCheckIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .healthcheck(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20130401HostedzoneIdKey(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
) {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}', params] as const
}

export function useGet20130401HostedzoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzoneIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].hostedzone(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401HostedzoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzoneIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].hostedzone(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20130401HostedzoneIdKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}', 'POST'] as const
}

export function usePost20130401HostedzoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401HostedzoneIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20130401HostedzoneIdKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}', 'DELETE'] as const
}

export function useDelete20130401HostedzoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20130401HostedzoneIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20130401KeysigningkeyHostedZoneIdNameKey() {
  return ['2013-04-01', '/2013-04-01/keysigningkey/{HostedZoneId}/{Name}', 'DELETE'] as const
}

export function useDelete20130401KeysigningkeyHostedZoneIdName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['keysigningkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20130401KeysigningkeyHostedZoneIdNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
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
              ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .keysigningkey(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20130401QueryloggingconfigIdKey(
  params: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']>[0],
) {
  return ['2013-04-01', '/2013-04-01/queryloggingconfig/{Id}', params] as const
}

export function useGet20130401QueryloggingconfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401QueryloggingconfigIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .queryloggingconfig(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401QueryloggingconfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401QueryloggingconfigIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .queryloggingconfig(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20130401QueryloggingconfigIdKey() {
  return ['2013-04-01', '/2013-04-01/queryloggingconfig/{Id}', 'DELETE'] as const
}

export function useDelete20130401QueryloggingconfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20130401QueryloggingconfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']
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
              ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .queryloggingconfig(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20130401DelegationsetIdKey(
  params: Parameters<(typeof client)['2013-04-01']['delegationset']>[0],
) {
  return ['2013-04-01', '/2013-04-01/delegationset/{Id}', params] as const
}

export function useGet20130401DelegationsetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['delegationset']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401DelegationsetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].delegationset(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401DelegationsetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['delegationset']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401DelegationsetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].delegationset(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20130401DelegationsetIdKey() {
  return ['2013-04-01', '/2013-04-01/delegationset/{Id}', 'DELETE'] as const
}

export function useDelete20130401DelegationsetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['delegationset']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20130401DelegationsetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']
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
              ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .delegationset(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20130401TrafficpolicyIdVersionKey(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0],
) {
  return ['2013-04-01', '/2013-04-01/trafficpolicy/{Id}/{Version}', params, params2] as const
}

export function useGet20130401TrafficpolicyIdVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpolicyIdVersionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .trafficpolicy(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401TrafficpolicyIdVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpolicyIdVersionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .trafficpolicy(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20130401TrafficpolicyIdVersionKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicy/{Id}/{Version}', 'POST'] as const
}

export function usePost20130401TrafficpolicyIdVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401TrafficpolicyIdVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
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
              ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .trafficpolicy(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20130401TrafficpolicyIdVersionKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicy/{Id}/{Version}', 'DELETE'] as const
}

export function useDelete20130401TrafficpolicyIdVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20130401TrafficpolicyIdVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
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
              ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .trafficpolicy(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20130401TrafficpolicyinstanceIdKey(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0],
) {
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstance/{Id}', params] as const
}

export function useGet20130401TrafficpolicyinstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpolicyinstanceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .trafficpolicyinstance(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401TrafficpolicyinstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpolicyinstanceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .trafficpolicyinstance(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20130401TrafficpolicyinstanceIdKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstance/{Id}', 'POST'] as const
}

export function usePost20130401TrafficpolicyinstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401TrafficpolicyinstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']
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
              ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .trafficpolicyinstance(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20130401TrafficpolicyinstanceIdKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstance/{Id}', 'DELETE'] as const
}

export function useDelete20130401TrafficpolicyinstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20130401TrafficpolicyinstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']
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
              ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .trafficpolicyinstance(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20130401HostedzoneIdDeauthorizevpcassociationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/deauthorizevpcassociation', 'POST'] as const
}

export function usePost20130401HostedzoneIdDeauthorizevpcassociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['deauthorizevpcassociation']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2013-04-01']['hostedzone']
            >['deauthorizevpcassociation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2013-04-01']['hostedzone']
          >['deauthorizevpcassociation']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2013-04-01']['hostedzone']
          >['deauthorizevpcassociation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401HostedzoneIdDeauthorizevpcassociationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2013-04-01']['hostedzone']
            >['deauthorizevpcassociation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2013-04-01']['hostedzone']
          >['deauthorizevpcassociation']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2013-04-01']['hostedzone']
          >['deauthorizevpcassociation']['post']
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
                (typeof client)['2013-04-01']['hostedzone']
              >['deauthorizevpcassociation']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2013-04-01']['hostedzone']
              >['deauthorizevpcassociation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(params)
          .deauthorizevpcassociation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20130401HostedzoneIdDisableDnssecKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/disable-dnssec', 'POST'] as const
}

export function usePost20130401HostedzoneIdDisableDnssec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401HostedzoneIdDisableDnssecKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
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
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(params)
          ['disable-dnssec'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20130401HostedzoneIdDisassociatevpcKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/disassociatevpc', 'POST'] as const
}

export function usePost20130401HostedzoneIdDisassociatevpc<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401HostedzoneIdDisassociatevpcKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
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
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(params)
          .disassociatevpc.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20130401HostedzoneIdEnableDnssecKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/enable-dnssec', 'POST'] as const
}

export function usePost20130401HostedzoneIdEnableDnssec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401HostedzoneIdEnableDnssecKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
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
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(params)
          ['enable-dnssec'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20130401AccountlimitTypeKey(
  params: Parameters<(typeof client)['2013-04-01']['accountlimit']>[0],
) {
  return ['2013-04-01', '/2013-04-01/accountlimit/{Type}', params] as const
}

export function useGet20130401AccountlimitType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['accountlimit']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401AccountlimitTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].accountlimit(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401AccountlimitType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['accountlimit']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401AccountlimitTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].accountlimit(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401ChangeIdKey(
  params: Parameters<(typeof client)['2013-04-01']['change']>[0],
) {
  return ['2013-04-01', '/2013-04-01/change/{Id}', params] as const
}

export function useGet20130401ChangeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['change']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['change']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401ChangeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].change(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401ChangeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['change']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['change']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401ChangeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].change(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401CheckeriprangesKey() {
  return ['2013-04-01', '/2013-04-01/checkeripranges'] as const
}

export function useGet20130401Checkeripranges<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['checkeripranges']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401CheckeriprangesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].checkeripranges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401Checkeripranges<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['checkeripranges']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401CheckeriprangesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].checkeripranges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401HostedzoneIdDnssecKey(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
) {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/dnssec', params] as const
}

export function useGet20130401HostedzoneIdDnssec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzoneIdDnssecKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(params)
          .dnssec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401HostedzoneIdDnssec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzoneIdDnssecKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(params)
          .dnssec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401GeolocationKey(
  options?: Parameters<(typeof client)['2013-04-01']['geolocation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/geolocation', keyArgs] as const
}

export function useGet20130401Geolocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['geolocation']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401GeolocationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].geolocation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401Geolocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['geolocation']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401GeolocationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].geolocation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401HealthcheckcountKey() {
  return ['2013-04-01', '/2013-04-01/healthcheckcount'] as const
}

export function useGet20130401Healthcheckcount<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['healthcheckcount']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HealthcheckcountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].healthcheckcount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401Healthcheckcount<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['healthcheckcount']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HealthcheckcountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].healthcheckcount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401HealthcheckHealthCheckIdLastfailurereasonKey(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
) {
  return [
    '2013-04-01',
    '/2013-04-01/healthcheck/{HealthCheckId}/lastfailurereason',
    params,
  ] as const
}

export function useGet20130401HealthcheckHealthCheckIdLastfailurereason<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HealthcheckHealthCheckIdLastfailurereasonKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .healthcheck(params)
          .lastfailurereason.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401HealthcheckHealthCheckIdLastfailurereason<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HealthcheckHealthCheckIdLastfailurereasonKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .healthcheck(params)
          .lastfailurereason.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401HealthcheckHealthCheckIdStatusKey(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
) {
  return ['2013-04-01', '/2013-04-01/healthcheck/{HealthCheckId}/status', params] as const
}

export function useGet20130401HealthcheckHealthCheckIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HealthcheckHealthCheckIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .healthcheck(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401HealthcheckHealthCheckIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HealthcheckHealthCheckIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .healthcheck(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401HostedzonecountKey() {
  return ['2013-04-01', '/2013-04-01/hostedzonecount'] as const
}

export function useGet20130401Hostedzonecount<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['hostedzonecount']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzonecountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].hostedzonecount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401Hostedzonecount<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['hostedzonecount']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzonecountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].hostedzonecount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401HostedzonelimitIdTypeKey(
  params: Parameters<(typeof client)['2013-04-01']['hostedzonelimit']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>[0],
) {
  return ['2013-04-01', '/2013-04-01/hostedzonelimit/{Id}/{Type}', params, params2] as const
}

export function useGet20130401HostedzonelimitIdType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzonelimit']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzonelimitIdTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .hostedzonelimit(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401HostedzonelimitIdType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzonelimit']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzonelimitIdTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .hostedzonelimit(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401ReusabledelegationsetlimitIdTypeKey(
  params: Parameters<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>[0],
) {
  return [
    '2013-04-01',
    '/2013-04-01/reusabledelegationsetlimit/{Id}/{Type}',
    params,
    params2,
  ] as const
}

export function useGet20130401ReusabledelegationsetlimitIdType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401ReusabledelegationsetlimitIdTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .reusabledelegationsetlimit(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401ReusabledelegationsetlimitIdType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401ReusabledelegationsetlimitIdTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .reusabledelegationsetlimit(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401TrafficpolicyinstancecountKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstancecount'] as const
}

export function useGet20130401Trafficpolicyinstancecount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpolicyinstancecountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2013-04-01'].trafficpolicyinstancecount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401Trafficpolicyinstancecount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpolicyinstancecountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2013-04-01'].trafficpolicyinstancecount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401CidrcollectionCidrCollectionIdCidrblocksKey(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2013-04-01',
    '/2013-04-01/cidrcollection/{CidrCollectionId}/cidrblocks',
    params,
    keyArgs,
  ] as const
}

export function useGet20130401CidrcollectionCidrCollectionIdCidrblocks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401CidrcollectionCidrCollectionIdCidrblocksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .cidrcollection(params)
          .cidrblocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401CidrcollectionCidrCollectionIdCidrblocks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401CidrcollectionCidrCollectionIdCidrblocksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .cidrcollection(params)
          .cidrblocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401GeolocationsKey(
  options?: Parameters<(typeof client)['2013-04-01']['geolocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/geolocations', keyArgs] as const
}

export function useGet20130401Geolocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['geolocations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401GeolocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].geolocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401Geolocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['geolocations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401GeolocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].geolocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401HostedzonesbynameKey(
  options?: Parameters<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/hostedzonesbyname', keyArgs] as const
}

export function useGet20130401Hostedzonesbyname<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzonesbynameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].hostedzonesbyname.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401Hostedzonesbyname<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzonesbynameKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].hostedzonesbyname.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401HostedzonesbyvpcVpcidVpcregionKey(
  options: Parameters<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/hostedzonesbyvpc#vpcid&vpcregion', keyArgs] as const
}

export function useGet20130401HostedzonesbyvpcVpcidVpcregion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzonesbyvpcVpcidVpcregionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401HostedzonesbyvpcVpcidVpcregion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzonesbyvpcVpcidVpcregionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401HostedzoneIdRrsetKey(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/rrset', params, keyArgs] as const
}

export function useGet20130401HostedzoneIdRrset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzoneIdRrsetKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(params)
          .rrset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401HostedzoneIdRrset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401HostedzoneIdRrsetKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(params)
          .rrset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20130401TagsResourceTypeKey() {
  return ['2013-04-01', '/2013-04-01/tags/{ResourceType}', 'POST'] as const
}

export function usePost20130401TagsResourceType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130401TagsResourceTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-04-01'].tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20130401TrafficpoliciesKey(
  options?: Parameters<(typeof client)['2013-04-01']['trafficpolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/trafficpolicies', keyArgs] as const
}

export function useGet20130401Trafficpolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['trafficpolicies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].trafficpolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401Trafficpolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['trafficpolicies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].trafficpolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401TrafficpolicyinstancesKey(
  options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstances', keyArgs] as const
}

export function useGet20130401Trafficpolicyinstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpolicyinstancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].trafficpolicyinstances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401Trafficpolicyinstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpolicyinstancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01'].trafficpolicyinstances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401TrafficpolicyinstancesHostedzoneIdKey(
  options: Parameters<
    (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstances/hostedzone#id', keyArgs] as const
}

export function useGet20130401TrafficpolicyinstancesHostedzoneId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpolicyinstancesHostedzoneIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2013-04-01'].trafficpolicyinstances['hostedzone#id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401TrafficpolicyinstancesHostedzoneId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpolicyinstancesHostedzoneIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2013-04-01'].trafficpolicyinstances['hostedzone#id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401TrafficpolicyinstancesTrafficpolicyIdVersionKey(
  options: Parameters<
    (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2013-04-01',
    '/2013-04-01/trafficpolicyinstances/trafficpolicy#id&version',
    keyArgs,
  ] as const
}

export function useGet20130401TrafficpolicyinstancesTrafficpolicyIdVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpolicyinstancesTrafficpolicyIdVersionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2013-04-01'].trafficpolicyinstances['trafficpolicy#id&version'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401TrafficpolicyinstancesTrafficpolicyIdVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpolicyinstancesTrafficpolicyIdVersionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2013-04-01'].trafficpolicyinstances['trafficpolicy#id&version'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401TrafficpoliciesIdVersionsKey(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicies']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/trafficpolicies/{Id}/versions', params, keyArgs] as const
}

export function useGet20130401TrafficpoliciesIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicies']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpoliciesIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .trafficpolicies(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401TrafficpoliciesIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicies']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TrafficpoliciesIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2013-04-01']
          .trafficpolicies(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130401TestdnsanswerHostedzoneidRecordnameRecordtypeKey(
  options: Parameters<
    (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2013-04-01',
    '/2013-04-01/testdnsanswer#hostedzoneid&recordname&recordtype',
    keyArgs,
  ] as const
}

export function useGet20130401TestdnsanswerHostedzoneidRecordnameRecordtype<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TestdnsanswerHostedzoneidRecordnameRecordtypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130401TestdnsanswerHostedzoneidRecordnameRecordtype<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130401TestdnsanswerHostedzoneidRecordnameRecordtypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
