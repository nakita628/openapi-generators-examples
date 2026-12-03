import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_20141113Key() {
  return ['2014-11-13'] as const
}

export function get_20150331Key() {
  return ['2015-03-31'] as const
}

export function get_20160819Key() {
  return ['2016-08-19'] as const
}

export function get_20170331Key() {
  return ['2017-03-31'] as const
}

export function get_20171031Key() {
  return ['2017-10-31'] as const
}

export function get_20181031Key() {
  return ['2018-10-31'] as const
}

export function get_20190925Key() {
  return ['2019-09-25'] as const
}

export function get_20190930Key() {
  return ['2019-09-30'] as const
}

export function get_20200422Key() {
  return ['2020-04-22'] as const
}

export function get_20200630Key() {
  return ['2020-06-30'] as const
}

export function get_20210720Key() {
  return ['2021-07-20'] as const
}

export function get_20211031Key() {
  return ['2021-10-31'] as const
}

export function get_20211115Key() {
  return ['2021-11-15'] as const
}

export function getGet20181031LayersLayerNameVersionsVersionNumberPolicyKey(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
) {
  return [
    '2018-10-31',
    '/2018-10-31/layers/{LayerName}/versions/{VersionNumber}/policy',
    params,
    params2,
  ] as const
}

export function useGet20181031LayersLayerNameVersionsVersionNumberPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
            >['policy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20181031LayersLayerNameVersionsVersionNumberPolicyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
            >['policy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2018-10-31']
          .layers(params)
          .versions(params2)
          .policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20181031LayersLayerNameVersionsVersionNumberPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
            >['policy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20181031LayersLayerNameVersionsVersionNumberPolicyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
            >['policy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2018-10-31']
          .layers(params)
          .versions(params2)
          .policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20181031LayersLayerNameVersionsVersionNumberPolicyKey() {
  return [
    '2018-10-31',
    '/2018-10-31/layers/{LayerName}/versions/{VersionNumber}/policy',
    'POST',
  ] as const
}

export function usePost20181031LayersLayerNameVersionsVersionNumberPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
        >['policy']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
            >['policy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
          >['policy']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
          >['policy']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20181031LayersLayerNameVersionsVersionNumberPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
            >['policy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
          >['policy']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
          >['policy']['post']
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
                ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
              >['policy']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
              >['policy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2018-10-31']
          .layers(params)
          .versions(params2)
          .policy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150331FunctionsFunctionNamePolicyKey(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/policy', params, keyArgs] as const
}

export function useGet20150331FunctionsFunctionNamePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331FunctionsFunctionNamePolicyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150331FunctionsFunctionNamePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331FunctionsFunctionNamePolicyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20150331FunctionsFunctionNamePolicyKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/policy', 'POST'] as const
}

export function usePost20150331FunctionsFunctionNamePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150331FunctionsFunctionNamePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']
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
              ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-03-31']['functions']>['policy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .policy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150331FunctionsFunctionNameAliasesKey(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/aliases', params, keyArgs] as const
}

export function useGet20150331FunctionsFunctionNameAliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331FunctionsFunctionNameAliasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150331FunctionsFunctionNameAliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331FunctionsFunctionNameAliasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20150331FunctionsFunctionNameAliasesKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/aliases', 'POST'] as const
}

export function usePost20150331FunctionsFunctionNameAliases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150331FunctionsFunctionNameAliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']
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
              ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .aliases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200422CodeSigningConfigsIndexKey(
  options?: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-04-22', '/2020-04-22/code-signing-configs/', keyArgs] as const
}

export function useGet20200422CodeSigningConfigsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200422CodeSigningConfigsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-04-22']['code-signing-configs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200422CodeSigningConfigsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200422CodeSigningConfigsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2020-04-22']['code-signing-configs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200422CodeSigningConfigsIndexKey() {
  return ['2020-04-22', '/2020-04-22/code-signing-configs/', 'POST'] as const
}

export function usePost20200422CodeSigningConfigsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['post']>[0]
      options?: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200422CodeSigningConfigsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['post']>[0]
        options?: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['post']>[0]
            options?: Parameters<(typeof client)['2020-04-22']['code-signing-configs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-04-22']['code-signing-configs'].post(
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

export function getGet20150331EventSourceMappingsIndexKey(
  options?: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-03-31', '/2015-03-31/event-source-mappings/', keyArgs] as const
}

export function useGet20150331EventSourceMappingsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331EventSourceMappingsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2015-03-31']['event-source-mappings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150331EventSourceMappingsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331EventSourceMappingsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2015-03-31']['event-source-mappings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20150331EventSourceMappingsIndexKey() {
  return ['2015-03-31', '/2015-03-31/event-source-mappings/', 'POST'] as const
}

export function usePost20150331EventSourceMappingsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['post']>[0]
      options?: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150331EventSourceMappingsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['post']>[0]
        options?: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['post']>[0]
            options?: Parameters<(typeof client)['2015-03-31']['event-source-mappings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-03-31']['event-source-mappings'].post(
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

export function getPost20150331FunctionsKey() {
  return ['2015-03-31', '/2015-03-31/functions', 'POST'] as const
}

export function usePost20150331Functions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-03-31']['functions']['post']>[0]
      options?: Parameters<(typeof client)['2015-03-31']['functions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150331FunctionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-03-31']['functions']['post']>[0]
        options?: Parameters<(typeof client)['2015-03-31']['functions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2015-03-31']['functions']['post']>[0]
            options?: Parameters<(typeof client)['2015-03-31']['functions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-03-31'].functions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20211031FunctionsFunctionNameUrlKey(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2021-10-31', '/2021-10-31/functions/{FunctionName}/url', params, keyArgs] as const
}

export function useGet20211031FunctionsFunctionNameUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20211031FunctionsFunctionNameUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2021-10-31'].functions(params).url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20211031FunctionsFunctionNameUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20211031FunctionsFunctionNameUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2021-10-31'].functions(params).url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20211031FunctionsFunctionNameUrlKey() {
  return ['2021-10-31', '/2021-10-31/functions/{FunctionName}/url', 'PUT'] as const
}

export function usePut20211031FunctionsFunctionNameUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20211031FunctionsFunctionNameUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']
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
              ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2021-10-31']['functions']>['url']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2021-10-31']
          .functions(params)
          .url.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20211031FunctionsFunctionNameUrlKey() {
  return ['2021-10-31', '/2021-10-31/functions/{FunctionName}/url', 'POST'] as const
}

export function usePost20211031FunctionsFunctionNameUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20211031FunctionsFunctionNameUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']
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
              ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2021-10-31']['functions']>['url']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2021-10-31']
          .functions(params)
          .url.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20211031FunctionsFunctionNameUrlKey() {
  return ['2021-10-31', '/2021-10-31/functions/{FunctionName}/url', 'DELETE'] as const
}

export function useDelete20211031FunctionsFunctionNameUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20211031FunctionsFunctionNameUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']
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
              ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2021-10-31']['functions']>['url']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2021-10-31']
          .functions(params)
          .url.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150331FunctionsFunctionNameAliasesNameKey(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>[0],
) {
  return [
    '2015-03-31',
    '/2015-03-31/functions/{FunctionName}/aliases/{Name}',
    params,
    params2,
  ] as const
}

export function useGet20150331FunctionsFunctionNameAliasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331FunctionsFunctionNameAliasesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .aliases(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150331FunctionsFunctionNameAliasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331FunctionsFunctionNameAliasesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .aliases(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20150331FunctionsFunctionNameAliasesNameKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/aliases/{Name}', 'PUT'] as const
}

export function usePut20150331FunctionsFunctionNameAliasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20150331FunctionsFunctionNameAliasesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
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
              ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .aliases(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20150331FunctionsFunctionNameAliasesNameKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/aliases/{Name}', 'DELETE'] as const
}

export function useDelete20150331FunctionsFunctionNameAliasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20150331FunctionsFunctionNameAliasesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']>['delete']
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
                ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2015-03-31']['functions']>['aliases']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .aliases(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200422CodeSigningConfigsCodeSigningConfigArnKey(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
) {
  return ['2020-04-22', '/2020-04-22/code-signing-configs/{CodeSigningConfigArn}', params] as const
}

export function useGet20200422CodeSigningConfigsCodeSigningConfigArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200422CodeSigningConfigsCodeSigningConfigArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-04-22']
          ['code-signing-configs'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200422CodeSigningConfigsCodeSigningConfigArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200422CodeSigningConfigsCodeSigningConfigArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-04-22']
          ['code-signing-configs'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20200422CodeSigningConfigsCodeSigningConfigArnKey() {
  return ['2020-04-22', '/2020-04-22/code-signing-configs/{CodeSigningConfigArn}', 'PUT'] as const
}

export function usePut20200422CodeSigningConfigsCodeSigningConfigArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200422CodeSigningConfigsCodeSigningConfigArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']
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
              ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-04-22']
          ['code-signing-configs'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20200422CodeSigningConfigsCodeSigningConfigArnKey() {
  return [
    '2020-04-22',
    '/2020-04-22/code-signing-configs/{CodeSigningConfigArn}',
    'DELETE',
  ] as const
}

export function useDelete20200422CodeSigningConfigsCodeSigningConfigArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200422CodeSigningConfigsCodeSigningConfigArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']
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
              ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-04-22']
          ['code-signing-configs'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150331EventSourceMappingsUUIDKey(
  params: Parameters<(typeof client)['2015-03-31']['event-source-mappings']>[0],
) {
  return ['2015-03-31', '/2015-03-31/event-source-mappings/{UUID}', params] as const
}

export function useGet20150331EventSourceMappingsUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['event-source-mappings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331EventSourceMappingsUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31']
          ['event-source-mappings'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150331EventSourceMappingsUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['event-source-mappings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331EventSourceMappingsUUIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31']
          ['event-source-mappings'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20150331EventSourceMappingsUUIDKey() {
  return ['2015-03-31', '/2015-03-31/event-source-mappings/{UUID}', 'PUT'] as const
}

export function usePut20150331EventSourceMappingsUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['event-source-mappings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20150331EventSourceMappingsUUIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']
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
              ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-03-31']
          ['event-source-mappings'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20150331EventSourceMappingsUUIDKey() {
  return ['2015-03-31', '/2015-03-31/event-source-mappings/{UUID}', 'DELETE'] as const
}

export function useDelete20150331EventSourceMappingsUUID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['event-source-mappings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20150331EventSourceMappingsUUIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']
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
              ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-03-31']['event-source-mappings']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-03-31']
          ['event-source-mappings'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150331FunctionsFunctionNameKey(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}', params, keyArgs] as const
}

export function useGet20150331FunctionsFunctionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331FunctionsFunctionNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31'].functions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150331FunctionsFunctionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331FunctionsFunctionNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31'].functions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20150331FunctionsFunctionNameKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}', 'DELETE'] as const
}

export function useDelete20150331FunctionsFunctionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20150331FunctionsFunctionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-03-31']['functions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200630FunctionsFunctionNameCodeSigningConfigKey(
  params: Parameters<(typeof client)['2020-06-30']['functions']>[0],
) {
  return ['2020-06-30', '/2020-06-30/functions/{FunctionName}/code-signing-config', params] as const
}

export function useGet20200630FunctionsFunctionNameCodeSigningConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-06-30']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200630FunctionsFunctionNameCodeSigningConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-06-30']
          .functions(params)
          ['code-signing-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200630FunctionsFunctionNameCodeSigningConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-06-30']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200630FunctionsFunctionNameCodeSigningConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-06-30']
          .functions(params)
          ['code-signing-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20200630FunctionsFunctionNameCodeSigningConfigKey() {
  return ['2020-06-30', '/2020-06-30/functions/{FunctionName}/code-signing-config', 'PUT'] as const
}

export function usePut20200630FunctionsFunctionNameCodeSigningConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-06-30']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200630FunctionsFunctionNameCodeSigningConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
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
              ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-06-30']
          .functions(params)
          ['code-signing-config'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20200630FunctionsFunctionNameCodeSigningConfigKey() {
  return [
    '2020-06-30',
    '/2020-06-30/functions/{FunctionName}/code-signing-config',
    'DELETE',
  ] as const
}

export function useDelete20200630FunctionsFunctionNameCodeSigningConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-06-30']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200630FunctionsFunctionNameCodeSigningConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-06-30']['functions']>['code-signing-config']['delete']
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
                (typeof client)['2020-06-30']['functions']
              >['code-signing-config']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2020-06-30']['functions']
              >['code-signing-config']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-06-30']
          .functions(params)
          ['code-signing-config'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPut20171031FunctionsFunctionNameConcurrencyKey() {
  return ['2017-10-31', '/2017-10-31/functions/{FunctionName}/concurrency', 'PUT'] as const
}

export function usePut20171031FunctionsFunctionNameConcurrency<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-10-31']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20171031FunctionsFunctionNameConcurrencyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']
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
              ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-10-31']
          .functions(params)
          .concurrency.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20171031FunctionsFunctionNameConcurrencyKey() {
  return ['2017-10-31', '/2017-10-31/functions/{FunctionName}/concurrency', 'DELETE'] as const
}

export function useDelete20171031FunctionsFunctionNameConcurrency<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-10-31']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20171031FunctionsFunctionNameConcurrencyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']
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
              ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2017-10-31']['functions']>['concurrency']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-10-31']
          .functions(params)
          .concurrency.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20190925FunctionsFunctionNameEventInvokeConfigKey(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2019-09-25',
    '/2019-09-25/functions/{FunctionName}/event-invoke-config',
    params,
    keyArgs,
  ] as const
}

export function useGet20190925FunctionsFunctionNameEventInvokeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20190925FunctionsFunctionNameEventInvokeConfigKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2019-09-25']
          .functions(params)
          ['event-invoke-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20190925FunctionsFunctionNameEventInvokeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20190925FunctionsFunctionNameEventInvokeConfigKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2019-09-25']
          .functions(params)
          ['event-invoke-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20190925FunctionsFunctionNameEventInvokeConfigKey() {
  return ['2019-09-25', '/2019-09-25/functions/{FunctionName}/event-invoke-config', 'PUT'] as const
}

export function usePut20190925FunctionsFunctionNameEventInvokeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20190925FunctionsFunctionNameEventInvokeConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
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
              ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2019-09-25']
          .functions(params)
          ['event-invoke-config'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20190925FunctionsFunctionNameEventInvokeConfigKey() {
  return ['2019-09-25', '/2019-09-25/functions/{FunctionName}/event-invoke-config', 'POST'] as const
}

export function usePost20190925FunctionsFunctionNameEventInvokeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20190925FunctionsFunctionNameEventInvokeConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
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
              ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2019-09-25']
          .functions(params)
          ['event-invoke-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20190925FunctionsFunctionNameEventInvokeConfigKey() {
  return [
    '2019-09-25',
    '/2019-09-25/functions/{FunctionName}/event-invoke-config',
    'DELETE',
  ] as const
}

export function useDelete20190925FunctionsFunctionNameEventInvokeConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20190925FunctionsFunctionNameEventInvokeConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['delete']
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
                (typeof client)['2019-09-25']['functions']
              >['event-invoke-config']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2019-09-25']['functions']
              >['event-invoke-config']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2019-09-25']
          .functions(params)
          ['event-invoke-config'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20181031LayersLayerNameVersionsVersionNumberKey(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
) {
  return [
    '2018-10-31',
    '/2018-10-31/layers/{LayerName}/versions/{VersionNumber}',
    params,
    params2,
  ] as const
}

export function useGet20181031LayersLayerNameVersionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20181031LayersLayerNameVersionsVersionNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2018-10-31']
          .layers(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20181031LayersLayerNameVersionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20181031LayersLayerNameVersionsVersionNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2018-10-31']
          .layers(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20181031LayersLayerNameVersionsVersionNumberKey() {
  return [
    '2018-10-31',
    '/2018-10-31/layers/{LayerName}/versions/{VersionNumber}',
    'DELETE',
  ] as const
}

export function useDelete20181031LayersLayerNameVersionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20181031LayersLayerNameVersionsVersionNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2018-10-31']
          .layers(params)
          .versions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20190930FunctionsFunctionNameProvisionedConcurrencyQualifierKey(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options: Parameters<
    ReturnType<
      (typeof client)['2019-09-30']['functions']
    >['provisioned-concurrency#Qualifier']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2019-09-30',
    '/2019-09-30/functions/{FunctionName}/provisioned-concurrency#Qualifier',
    params,
    keyArgs,
  ] as const
}

export function useGet20190930FunctionsFunctionNameProvisionedConcurrencyQualifier<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#Qualifier']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client)['2019-09-30']['functions']
      >['provisioned-concurrency#Qualifier']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20190930FunctionsFunctionNameProvisionedConcurrencyQualifierKey(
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
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#Qualifier']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2019-09-30']
          .functions(params)
          ['provisioned-concurrency#Qualifier'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20190930FunctionsFunctionNameProvisionedConcurrencyQualifier<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#Qualifier']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client)['2019-09-30']['functions']
      >['provisioned-concurrency#Qualifier']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20190930FunctionsFunctionNameProvisionedConcurrencyQualifierKey(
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
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#Qualifier']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2019-09-30']
          .functions(params)
          ['provisioned-concurrency#Qualifier'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20190930FunctionsFunctionNameProvisionedConcurrencyQualifierKey() {
  return [
    '2019-09-30',
    '/2019-09-30/functions/{FunctionName}/provisioned-concurrency#Qualifier',
    'PUT',
  ] as const
}

export function usePut20190930FunctionsFunctionNameProvisionedConcurrencyQualifier<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#Qualifier']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2019-09-30']['functions']
          >['provisioned-concurrency#Qualifier']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['2019-09-30']['functions']
          >['provisioned-concurrency#Qualifier']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPut20190930FunctionsFunctionNameProvisionedConcurrencyQualifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#Qualifier']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2019-09-30']['functions']
          >['provisioned-concurrency#Qualifier']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['2019-09-30']['functions']
          >['provisioned-concurrency#Qualifier']['put']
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
                (typeof client)['2019-09-30']['functions']
              >['provisioned-concurrency#Qualifier']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client)['2019-09-30']['functions']
              >['provisioned-concurrency#Qualifier']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2019-09-30']
          .functions(params)
          ['provisioned-concurrency#Qualifier'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20190930FunctionsFunctionNameProvisionedConcurrencyQualifierKey() {
  return [
    '2019-09-30',
    '/2019-09-30/functions/{FunctionName}/provisioned-concurrency#Qualifier',
    'DELETE',
  ] as const
}

export function useDelete20190930FunctionsFunctionNameProvisionedConcurrencyQualifier<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#Qualifier']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#Qualifier']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client)['2019-09-30']['functions']
          >['provisioned-concurrency#Qualifier']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['2019-09-30']['functions']
          >['provisioned-concurrency#Qualifier']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDelete20190930FunctionsFunctionNameProvisionedConcurrencyQualifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#Qualifier']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client)['2019-09-30']['functions']
          >['provisioned-concurrency#Qualifier']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['2019-09-30']['functions']
          >['provisioned-concurrency#Qualifier']['delete']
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
                (typeof client)['2019-09-30']['functions']
              >['provisioned-concurrency#Qualifier']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client)['2019-09-30']['functions']
              >['provisioned-concurrency#Qualifier']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2019-09-30']
          .functions(params)
          ['provisioned-concurrency#Qualifier'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20160819AccountSettingsIndexKey() {
  return ['2016-08-19', '/2016-08-19/account-settings/'] as const
}

export function useGet20160819AccountSettingsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2016-08-19']['account-settings']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2016-08-19']['account-settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2016-08-19']['account-settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20160819AccountSettingsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2016-08-19']['account-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2016-08-19']['account-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20160819AccountSettingsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2016-08-19']['account-settings']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2016-08-19']['account-settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2016-08-19']['account-settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20160819AccountSettingsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2016-08-19']['account-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2016-08-19']['account-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20190930FunctionsFunctionNameConcurrencyKey(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
) {
  return ['2019-09-30', '/2019-09-30/functions/{FunctionName}/concurrency', params] as const
}

export function useGet20190930FunctionsFunctionNameConcurrency<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20190930FunctionsFunctionNameConcurrencyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2019-09-30']
          .functions(params)
          .concurrency.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20190930FunctionsFunctionNameConcurrency<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20190930FunctionsFunctionNameConcurrencyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2019-09-30']['functions']>['concurrency']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2019-09-30']
          .functions(params)
          .concurrency.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150331FunctionsFunctionNameConfigurationKey(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-03-31',
    '/2015-03-31/functions/{FunctionName}/configuration',
    params,
    keyArgs,
  ] as const
}

export function useGet20150331FunctionsFunctionNameConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331FunctionsFunctionNameConfigurationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150331FunctionsFunctionNameConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331FunctionsFunctionNameConfigurationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20150331FunctionsFunctionNameConfigurationKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/configuration', 'PUT'] as const
}

export function usePut20150331FunctionsFunctionNameConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20150331FunctionsFunctionNameConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']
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
              ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-03-31']['functions']>['configuration']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .configuration.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20181031LayersFindLayerVersionArnKey(
  options: Parameters<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2018-10-31', '/2018-10-31/layers#find=LayerVersion&Arn', keyArgs] as const
}

export function useGet20181031LayersFindLayerVersionArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20181031LayersFindLayerVersionArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2018-10-31']['layers#find=LayerVersion&Arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20181031LayersFindLayerVersionArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20181031LayersFindLayerVersionArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2018-10-31']['layers#find=LayerVersion&Arn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2018-10-31']['layers#find=LayerVersion&Arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20210720FunctionsFunctionNameRuntimeManagementConfigKey(
  params: Parameters<(typeof client)['2021-07-20']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2021-07-20',
    '/2021-07-20/functions/{FunctionName}/runtime-management-config',
    params,
    keyArgs,
  ] as const
}

export function useGet20210720FunctionsFunctionNameRuntimeManagementConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-07-20']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2021-07-20']['functions']
            >['runtime-management-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20210720FunctionsFunctionNameRuntimeManagementConfigKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2021-07-20']['functions']
            >['runtime-management-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2021-07-20']
          .functions(params)
          ['runtime-management-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20210720FunctionsFunctionNameRuntimeManagementConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-07-20']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2021-07-20']['functions']
            >['runtime-management-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20210720FunctionsFunctionNameRuntimeManagementConfigKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2021-07-20']['functions']
            >['runtime-management-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2021-07-20']
          .functions(params)
          ['runtime-management-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20210720FunctionsFunctionNameRuntimeManagementConfigKey() {
  return [
    '2021-07-20',
    '/2021-07-20/functions/{FunctionName}/runtime-management-config',
    'PUT',
  ] as const
}

export function usePut20210720FunctionsFunctionNameRuntimeManagementConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-07-20']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2021-07-20']['functions']
            >['runtime-management-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20210720FunctionsFunctionNameRuntimeManagementConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2021-07-20']['functions']
            >['runtime-management-config']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2021-07-20']['functions']>['runtime-management-config']['put']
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
                (typeof client)['2021-07-20']['functions']
              >['runtime-management-config']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2021-07-20']['functions']
              >['runtime-management-config']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2021-07-20']
          .functions(params)
          ['runtime-management-config'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150331FunctionsFunctionNameInvocationsKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/invocations', 'POST'] as const
}

export function usePost20150331FunctionsFunctionNameInvocations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150331FunctionsFunctionNameInvocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']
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
              ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-03-31']['functions']>['invocations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .invocations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20141113FunctionsFunctionNameInvokeAsyncIndexKey() {
  return ['2014-11-13', '/2014-11-13/functions/{FunctionName}/invoke-async/', 'POST'] as const
}

export function usePost20141113FunctionsFunctionNameInvokeAsyncIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2014-11-13']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20141113FunctionsFunctionNameInvokeAsyncIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']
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
              ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2014-11-13']['functions']>['invoke-async']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2014-11-13']
          .functions(params)
          ['invoke-async'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20211115FunctionsFunctionNameResponseStreamingInvocationsKey() {
  return [
    '2021-11-15',
    '/2021-11-15/functions/{FunctionName}/response-streaming-invocations',
    'POST',
  ] as const
}

export function usePost20211115FunctionsFunctionNameResponseStreamingInvocations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2021-11-15']['functions']
        >['response-streaming-invocations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-11-15']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2021-11-15']['functions']
            >['response-streaming-invocations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2021-11-15']['functions']
          >['response-streaming-invocations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2021-11-15']['functions']
          >['response-streaming-invocations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20211115FunctionsFunctionNameResponseStreamingInvocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2021-11-15']['functions']
            >['response-streaming-invocations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2021-11-15']['functions']
          >['response-streaming-invocations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2021-11-15']['functions']
          >['response-streaming-invocations']['post']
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
                (typeof client)['2021-11-15']['functions']
              >['response-streaming-invocations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2021-11-15']['functions']
              >['response-streaming-invocations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2021-11-15']
          .functions(params)
          ['response-streaming-invocations'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20190925FunctionsFunctionNameEventInvokeConfigListKey(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2019-09-25',
    '/2019-09-25/functions/{FunctionName}/event-invoke-config/list',
    params,
    keyArgs,
  ] as const
}

export function useGet20190925FunctionsFunctionNameEventInvokeConfigList<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2019-09-25']['functions']
            >['event-invoke-config']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['list']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20190925FunctionsFunctionNameEventInvokeConfigListKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2019-09-25']['functions']
            >['event-invoke-config']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2019-09-25']
          .functions(params)
          ['event-invoke-config'].list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20190925FunctionsFunctionNameEventInvokeConfigList<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-25']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2019-09-25']['functions']
            >['event-invoke-config']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2019-09-25']['functions']>['event-invoke-config']['list']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20190925FunctionsFunctionNameEventInvokeConfigListKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2019-09-25']['functions']
            >['event-invoke-config']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2019-09-25']
          .functions(params)
          ['event-invoke-config'].list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20211031FunctionsFunctionNameUrlsKey(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2021-10-31', '/2021-10-31/functions/{FunctionName}/urls', params, keyArgs] as const
}

export function useGet20211031FunctionsFunctionNameUrls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20211031FunctionsFunctionNameUrlsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2021-10-31'].functions(params).urls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20211031FunctionsFunctionNameUrls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2021-10-31']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20211031FunctionsFunctionNameUrlsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2021-10-31']['functions']>['urls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2021-10-31'].functions(params).urls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150331FunctionsIndexKey(
  options?: Parameters<(typeof client)['2015-03-31']['functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-03-31', '/2015-03-31/functions/', keyArgs] as const
}

export function useGet20150331FunctionsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-03-31']['functions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331FunctionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31'].functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150331FunctionsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-03-31']['functions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331FunctionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-03-31']['functions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31'].functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200422CodeSigningConfigsCodeSigningConfigArnFunctionsKey(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-04-22',
    '/2020-04-22/code-signing-configs/{CodeSigningConfigArn}/functions',
    params,
    keyArgs,
  ] as const
}

export function useGet20200422CodeSigningConfigsCodeSigningConfigArnFunctions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200422CodeSigningConfigsCodeSigningConfigArnFunctionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-04-22']
          ['code-signing-configs'](params)
          .functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200422CodeSigningConfigsCodeSigningConfigArnFunctions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-04-22']['code-signing-configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200422CodeSigningConfigsCodeSigningConfigArnFunctionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-04-22']['code-signing-configs']>['functions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-04-22']
          ['code-signing-configs'](params)
          .functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20181031LayersLayerNameVersionsKey(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  options?: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2018-10-31', '/2018-10-31/layers/{LayerName}/versions', params, keyArgs] as const
}

export function useGet20181031LayersLayerNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20181031LayersLayerNameVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2018-10-31']
          .layers(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20181031LayersLayerNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20181031LayersLayerNameVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2018-10-31']
          .layers(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20181031LayersLayerNameVersionsKey() {
  return ['2018-10-31', '/2018-10-31/layers/{LayerName}/versions', 'POST'] as const
}

export function usePost20181031LayersLayerNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20181031LayersLayerNameVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']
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
              ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2018-10-31']['layers']>['versions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2018-10-31']
          .layers(params)
          .versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20181031LayersKey(
  options?: Parameters<(typeof client)['2018-10-31']['layers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2018-10-31', '/2018-10-31/layers', keyArgs] as const
}

export function useGet20181031Layers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2018-10-31']['layers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2018-10-31']['layers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2018-10-31']['layers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20181031LayersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2018-10-31']['layers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2018-10-31'].layers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20181031Layers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2018-10-31']['layers']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2018-10-31']['layers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2018-10-31']['layers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20181031LayersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2018-10-31']['layers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2018-10-31'].layers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20190930FunctionsFunctionNameProvisionedConcurrencyListALLKey(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options: Parameters<
    ReturnType<
      (typeof client)['2019-09-30']['functions']
    >['provisioned-concurrency#List=ALL']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2019-09-30',
    '/2019-09-30/functions/{FunctionName}/provisioned-concurrency#List=ALL',
    params,
    keyArgs,
  ] as const
}

export function useGet20190930FunctionsFunctionNameProvisionedConcurrencyListALL<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#List=ALL']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#List=ALL']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client)['2019-09-30']['functions']
      >['provisioned-concurrency#List=ALL']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20190930FunctionsFunctionNameProvisionedConcurrencyListALLKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#List=ALL']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2019-09-30']
          .functions(params)
          ['provisioned-concurrency#List=ALL'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20190930FunctionsFunctionNameProvisionedConcurrencyListALL<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2019-09-30']['functions']
        >['provisioned-concurrency#List=ALL']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2019-09-30']['functions']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#List=ALL']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client)['2019-09-30']['functions']
      >['provisioned-concurrency#List=ALL']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20190930FunctionsFunctionNameProvisionedConcurrencyListALLKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2019-09-30']['functions']
            >['provisioned-concurrency#List=ALL']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2019-09-30']
          .functions(params)
          ['provisioned-concurrency#List=ALL'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20170331TagsARNKey(
  params: Parameters<(typeof client)['2017-03-31']['tags']>[0],
) {
  return ['2017-03-31', '/2017-03-31/tags/{ARN}', params] as const
}

export function useGet20170331TagsARN<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-03-31']['tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170331TagsARNKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-03-31'].tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20170331TagsARN<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-03-31']['tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20170331TagsARNKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2017-03-31'].tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20170331TagsARNKey() {
  return ['2017-03-31', '/2017-03-31/tags/{ARN}', 'POST'] as const
}

export function usePost20170331TagsARN<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-03-31']['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20170331TagsARNKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2017-03-31']['tags']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2017-03-31'].tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150331FunctionsFunctionNameVersionsKey(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/versions', params, keyArgs] as const
}

export function useGet20150331FunctionsFunctionNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331FunctionsFunctionNameVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150331FunctionsFunctionNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150331FunctionsFunctionNameVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20150331FunctionsFunctionNameVersionsKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/versions', 'POST'] as const
}

export function usePost20150331FunctionsFunctionNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150331FunctionsFunctionNameVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']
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
              ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-03-31']['functions']>['versions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20181031LayersLayerNameVersionsVersionNumberPolicyStatementIdKey() {
  return [
    '2018-10-31',
    '/2018-10-31/layers/{LayerName}/versions/{VersionNumber}/policy/{StatementId}',
    'DELETE',
  ] as const
}

export function useDelete20181031LayersLayerNameVersionsVersionNumberPolicyStatementId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2018-10-31']['layers']>[0],
  params2: Parameters<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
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
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDelete20181031LayersLayerNameVersionsVersionNumberPolicyStatementIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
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
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2018-10-31']['layers']>['versions']>['policy']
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
                  ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
                >['policy']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2018-10-31']['layers']>['versions']
                >['policy']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2018-10-31']
          .layers(params)
          .versions(params2)
          .policy(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20150331FunctionsFunctionNamePolicyStatementIdKey() {
  return [
    '2015-03-31',
    '/2015-03-31/functions/{FunctionName}/policy/{StatementId}',
    'DELETE',
  ] as const
}

export function useDelete20150331FunctionsFunctionNamePolicyStatementId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20150331FunctionsFunctionNamePolicyStatementIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['policy']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .policy(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPut20150331FunctionsFunctionNameCodeKey() {
  return ['2015-03-31', '/2015-03-31/functions/{FunctionName}/code', 'PUT'] as const
}

export function usePut20150331FunctionsFunctionNameCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-03-31']['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20150331FunctionsFunctionNameCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']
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
              ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-03-31']['functions']>['code']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-03-31']
          .functions(params)
          .code.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
