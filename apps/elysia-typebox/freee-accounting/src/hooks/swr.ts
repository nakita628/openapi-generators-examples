import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApi1PartnersKey(
  options: Parameters<(typeof client.api)['1']['partners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/partners', keyArgs] as const
}

export function useGetApi1Partners<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['partners']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['partners']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['partners']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PartnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['partners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].partners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1Partners<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['partners']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['partners']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['partners']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PartnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['partners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].partners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1PartnersKey() {
  return ['api', '/api/1/partners', 'POST'] as const
}

export function usePostApi1Partners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['partners']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['partners']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['partners']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['partners']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1PartnersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['partners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['partners']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['partners']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['partners']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['partners']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].partners.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1PartnersIdKey(
  params: Parameters<(typeof client.api)['1']['partners']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['partners']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/partners/{id}', params, keyArgs] as const
}

export function useGetApi1PartnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['partners']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['partners']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PartnersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].partners(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1PartnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['partners']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['partners']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PartnersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].partners(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1PartnersIdKey() {
  return ['api', '/api/1/partners/{id}', 'PUT'] as const
}

export function usePutApi1PartnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['partners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['partners']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['partners']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1PartnersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['partners']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['partners']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['partners']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['1']['partners']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].partners(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1PartnersIdKey() {
  return ['api', '/api/1/partners/{id}', 'DELETE'] as const
}

export function useDeleteApi1PartnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['partners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['partners']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['partners']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1PartnersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['partners']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['partners']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['1']['partners']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.api)['1']['partners']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].partners(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApi1PartnersCodeCodeKey() {
  return ['api', '/api/1/partners/code/{code}', 'PUT'] as const
}

export function usePutApi1PartnersCodeCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['partners']['code']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1PartnersCodeCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['1']['partners']['code']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].partners
          .code(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApi1PartnersUpsertByCodeKey() {
  return ['api', '/api/1/partners/upsert_by_code', 'PUT'] as const
}

export function usePutApi1PartnersUpsertByCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['partners']['upsert_by_code']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['partners']['upsert_by_code']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['partners']['upsert_by_code']['put']>[0]
      options?: Parameters<(typeof client.api)['1']['partners']['upsert_by_code']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1PartnersUpsertByCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['partners']['upsert_by_code']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['partners']['upsert_by_code']['put']>[0]
        options?: Parameters<(typeof client.api)['1']['partners']['upsert_by_code']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['partners']['upsert_by_code']['put']>[0]
            options?: Parameters<(typeof client.api)['1']['partners']['upsert_by_code']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].partners.upsert_by_code.put(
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

export function getGetApi1FormsSelectablesKey(
  options: Parameters<(typeof client.api)['1']['forms']['selectables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/forms/selectables', keyArgs] as const
}

export function useGetApi1FormsSelectables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['forms']['selectables']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['forms']['selectables']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['forms']['selectables']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1FormsSelectablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['forms']['selectables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].forms.selectables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1FormsSelectables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['forms']['selectables']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['forms']['selectables']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['forms']['selectables']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1FormsSelectablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['forms']['selectables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].forms.selectables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1AccountItemsIdKey(
  params: Parameters<(typeof client.api)['1']['account_items']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/account_items/{id}', params, keyArgs] as const
}

export function useGetApi1AccountItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['account_items']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1AccountItemsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].account_items(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1AccountItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['account_items']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1AccountItemsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].account_items(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1AccountItemsIdKey() {
  return ['api', '/api/1/account_items/{id}', 'PUT'] as const
}

export function usePutApi1AccountItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['account_items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1AccountItemsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .account_items(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1AccountItemsIdKey() {
  return ['api', '/api/1/account_items/{id}', 'DELETE'] as const
}

export function useDeleteApi1AccountItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['account_items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1AccountItemsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['account_items']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.api)['1']['account_items']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .account_items(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1AccountItemsKey(
  options: Parameters<(typeof client.api)['1']['account_items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/account_items', keyArgs] as const
}

export function useGetApi1AccountItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['account_items']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['account_items']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['account_items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1AccountItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['account_items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].account_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1AccountItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['account_items']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['account_items']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['account_items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1AccountItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['account_items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].account_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1AccountItemsKey() {
  return ['api', '/api/1/account_items', 'POST'] as const
}

export function usePostApi1AccountItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['account_items']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['account_items']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['account_items']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['account_items']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1AccountItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['account_items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['account_items']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['account_items']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['account_items']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['account_items']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].account_items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApi1AccountItemsCodeUpsertKey() {
  return ['api', '/api/1/account_items/code/upsert', 'PUT'] as const
}

export function usePutApi1AccountItemsCodeUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['account_items']['code']['upsert']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['account_items']['code']['upsert']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['account_items']['code']['upsert']['put']>[0]
      options?: Parameters<(typeof client.api)['1']['account_items']['code']['upsert']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1AccountItemsCodeUpsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['account_items']['code']['upsert']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['account_items']['code']['upsert']['put']>[0]
        options?: Parameters<(typeof client.api)['1']['account_items']['code']['upsert']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['account_items']['code']['upsert']['put']>[0]
            options?: Parameters<
              (typeof client.api)['1']['account_items']['code']['upsert']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].account_items.code.upsert.put(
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

export function getGetApi1TagsKey(options: Parameters<(typeof client.api)['1']['tags']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/tags', keyArgs] as const
}

export function useGetApi1Tags<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['tags']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['tags']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1Tags<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['tags']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['tags']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1TagsKey() {
  return ['api', '/api/1/tags', 'POST'] as const
}

export function usePostApi1Tags<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['tags']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['tags']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['tags']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['tags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1TagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['tags']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['tags']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['tags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1TagsIdKey(
  params: Parameters<(typeof client.api)['1']['tags']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/tags/{id}', params, keyArgs] as const
}

export function useGetApi1TagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['tags']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1TagsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1TagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['tags']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1TagsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1TagsIdKey() {
  return ['api', '/api/1/tags/{id}', 'PUT'] as const
}

export function usePutApi1TagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['tags']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['tags']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1TagsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['tags']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['tags']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['tags']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['1']['tags']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].tags(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1TagsIdKey() {
  return ['api', '/api/1/tags/{id}', 'DELETE'] as const
}

export function useDeleteApi1TagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['tags']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['tags']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1TagsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['tags']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['tags']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['tags']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['1']['tags']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.api)['1']['tags']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].tags(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1SectionsKey(
  options: Parameters<(typeof client.api)['1']['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/sections', keyArgs] as const
}

export function useGetApi1Sections<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['sections']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['sections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['sections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1SectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['sections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].sections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1Sections<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['sections']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['sections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['sections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1SectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['sections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].sections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1SectionsKey() {
  return ['api', '/api/1/sections', 'POST'] as const
}

export function usePostApi1Sections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['sections']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['sections']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['sections']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['sections']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1SectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['sections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['sections']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['sections']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['sections']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['sections']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].sections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1SectionsIdKey(
  params: Parameters<(typeof client.api)['1']['sections']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['sections']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/sections/{id}', params, keyArgs] as const
}

export function useGetApi1SectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['sections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['sections']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1SectionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].sections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1SectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['sections']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['sections']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1SectionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].sections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1SectionsIdKey() {
  return ['api', '/api/1/sections/{id}', 'PUT'] as const
}

export function usePutApi1SectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['sections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['sections']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['sections']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1SectionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['sections']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['sections']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['sections']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['1']['sections']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].sections(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1SectionsIdKey() {
  return ['api', '/api/1/sections/{id}', 'DELETE'] as const
}

export function useDeleteApi1SectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['sections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['sections']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['sections']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1SectionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['sections']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['sections']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['sections']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['1']['sections']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.api)['1']['sections']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].sections(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApi1SectionsCodeUpsertKey() {
  return ['api', '/api/1/sections/code/upsert', 'PUT'] as const
}

export function usePutApi1SectionsCodeUpsert<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['sections']['code']['upsert']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['sections']['code']['upsert']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['sections']['code']['upsert']['put']>[0]
      options?: Parameters<(typeof client.api)['1']['sections']['code']['upsert']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1SectionsCodeUpsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['sections']['code']['upsert']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['sections']['code']['upsert']['put']>[0]
        options?: Parameters<(typeof client.api)['1']['sections']['code']['upsert']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['sections']['code']['upsert']['put']>[0]
            options?: Parameters<(typeof client.api)['1']['sections']['code']['upsert']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].sections.code.upsert.put(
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

export function getGetApi1InvoicesKey(
  options: Parameters<(typeof client.api)['1']['invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/invoices', keyArgs] as const
}

export function useGetApi1Invoices<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['invoices']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['invoices']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['invoices']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1InvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1Invoices<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['invoices']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['invoices']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['invoices']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1InvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1InvoicesIdKey(
  params: Parameters<(typeof client.api)['1']['invoices']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['invoices']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/invoices/{id}', params, keyArgs] as const
}

export function useGetApi1InvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['invoices']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['invoices']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['invoices']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['invoices']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1InvoicesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['invoices']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1InvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['invoices']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['invoices']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['invoices']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['invoices']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1InvoicesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['invoices']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1QuotationsKey(
  options: Parameters<(typeof client.api)['1']['quotations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/quotations', keyArgs] as const
}

export function useGetApi1Quotations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['quotations']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['quotations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['quotations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1QuotationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['quotations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].quotations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1Quotations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['quotations']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['quotations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['quotations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1QuotationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['quotations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].quotations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1QuotationsIdKey(
  params: Parameters<(typeof client.api)['1']['quotations']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['quotations']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/quotations/{id}', params, keyArgs] as const
}

export function useGetApi1QuotationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['quotations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['quotations']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['quotations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['quotations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1QuotationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['quotations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].quotations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1QuotationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['quotations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['quotations']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['quotations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['quotations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1QuotationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['quotations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].quotations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1DealsKey(
  options: Parameters<(typeof client.api)['1']['deals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/deals', keyArgs] as const
}

export function useGetApi1Deals<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['deals']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['deals']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['deals']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1DealsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['deals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].deals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1Deals<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['deals']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['deals']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['deals']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1DealsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['deals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].deals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1DealsKey() {
  return ['api', '/api/1/deals', 'POST'] as const
}

export function usePostApi1Deals<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['deals']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['deals']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['deals']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['deals']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1DealsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['deals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['deals']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['deals']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['deals']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['deals']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].deals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1DealsIdKey(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['deals']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/deals/{id}', params, keyArgs] as const
}

export function useGetApi1DealsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['deals']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1DealsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].deals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1DealsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['deals']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1DealsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].deals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1DealsIdKey() {
  return ['api', '/api/1/deals/{id}', 'PUT'] as const
}

export function usePutApi1DealsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['deals']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1DealsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['deals']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['deals']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].deals(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1DealsIdKey() {
  return ['api', '/api/1/deals/{id}', 'DELETE'] as const
}

export function useDeleteApi1DealsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['deals']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1DealsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['deals']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.api)['1']['deals']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].deals(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApi1DealsIdRenewsKey() {
  return ['api', '/api/1/deals/{id}/renews', 'POST'] as const
}

export function usePostApi1DealsIdRenews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1DealsIdRenewsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .deals(params)
          .renews.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApi1DealsIdRenewsRenewIdKey() {
  return ['api', '/api/1/deals/{id}/renews/{renew_id}', 'PUT'] as const
}

export function usePutApi1DealsIdRenewsRenewId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1DealsIdRenewsRenewIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']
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
              ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .deals(params)
          .renews(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1DealsIdRenewsRenewIdKey() {
  return ['api', '/api/1/deals/{id}/renews/{renew_id}', 'DELETE'] as const
}

export function useDeleteApi1DealsIdRenewsRenewId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['deals']>['renews']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1DealsIdRenewsRenewIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']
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
              ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client.api)['1']['deals']>['renews']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .deals(params)
          .renews(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApi1DealsIdPaymentsKey() {
  return ['api', '/api/1/deals/{id}/payments', 'POST'] as const
}

export function usePostApi1DealsIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1DealsIdPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['deals']>['payments']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['deals']>['payments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .deals(params)
          .payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApi1DealsIdPaymentsPaymentIdKey() {
  return ['api', '/api/1/deals/{id}/payments/{payment_id}', 'PUT'] as const
}

export function usePutApi1DealsIdPaymentsPaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['deals']>['payments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1DealsIdPaymentsPaymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']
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
              ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .deals(params)
          .payments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1DealsIdPaymentsPaymentIdKey() {
  return ['api', '/api/1/deals/{id}/payments/{payment_id}', 'DELETE'] as const
}

export function useDeleteApi1DealsIdPaymentsPaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['deals']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['deals']>['payments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1DealsIdPaymentsPaymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']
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
              ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client.api)['1']['deals']>['payments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .deals(params)
          .payments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1ManualJournalsKey(
  options: Parameters<(typeof client.api)['1']['manual_journals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/manual_journals', keyArgs] as const
}

export function useGetApi1ManualJournals<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['manual_journals']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ManualJournalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].manual_journals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ManualJournals<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['manual_journals']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ManualJournalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].manual_journals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1ManualJournalsKey() {
  return ['api', '/api/1/manual_journals', 'POST'] as const
}

export function usePostApi1ManualJournals<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['manual_journals']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['manual_journals']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1ManualJournalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['manual_journals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['manual_journals']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['manual_journals']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['manual_journals']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['manual_journals']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].manual_journals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1ManualJournalsIdKey(
  params: Parameters<(typeof client.api)['1']['manual_journals']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/manual_journals/{id}', params, keyArgs] as const
}

export function useGetApi1ManualJournalsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['manual_journals']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ManualJournalsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].manual_journals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ManualJournalsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['manual_journals']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ManualJournalsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].manual_journals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1ManualJournalsIdKey() {
  return ['api', '/api/1/manual_journals/{id}', 'PUT'] as const
}

export function usePutApi1ManualJournalsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['manual_journals']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1ManualJournalsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .manual_journals(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1ManualJournalsIdKey() {
  return ['api', '/api/1/manual_journals/{id}', 'DELETE'] as const
}

export function useDeleteApi1ManualJournalsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['manual_journals']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1ManualJournalsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['1']['manual_journals']>['delete']>[0]
            options: Parameters<
              ReturnType<(typeof client.api)['1']['manual_journals']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .manual_journals(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1UsersKey(
  options: Parameters<(typeof client.api)['1']['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/users', keyArgs] as const
}

export function useGetApi1Users<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['users']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['users']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['users']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1Users<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['users']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['users']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['users']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1UsersMeKey(
  options?: Parameters<(typeof client.api)['1']['users']['me']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/users/me', keyArgs] as const
}

export function useGetApi1UsersMe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['users']['me']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['users']['me']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['1']['users']['me']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1UsersMeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['users']['me']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1UsersMe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['users']['me']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['users']['me']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['1']['users']['me']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1UsersMeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['users']['me']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1UsersMeKey() {
  return ['api', '/api/1/users/me', 'PUT'] as const
}

export function usePutApi1UsersMe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['users']['me']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['users']['me']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['users']['me']['put']>[0]
      options?: Parameters<(typeof client.api)['1']['users']['me']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1UsersMeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['users']['me']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['users']['me']['put']>[0]
        options?: Parameters<(typeof client.api)['1']['users']['me']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['users']['me']['put']>[0]
            options?: Parameters<(typeof client.api)['1']['users']['me']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].users.me.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1UsersCapabilitiesKey(
  options: Parameters<(typeof client.api)['1']['users']['capabilities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/users/capabilities', keyArgs] as const
}

export function useGetApi1UsersCapabilities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['users']['capabilities']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['users']['capabilities']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['users']['capabilities']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1UsersCapabilitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['users']['capabilities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].users.capabilities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1UsersCapabilities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['users']['capabilities']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['users']['capabilities']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['users']['capabilities']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1UsersCapabilitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['users']['capabilities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].users.capabilities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1CompaniesKey() {
  return ['api', '/api/1/companies'] as const
}

export function useGetApi1Companies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['companies']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['companies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['1']['companies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApi1CompaniesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['companies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1Companies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['companies']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['companies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['1']['companies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApi1CompaniesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['companies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1CompaniesIdKey(
  params: Parameters<(typeof client.api)['1']['companies']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['1']['companies']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/companies/{id}', params, keyArgs] as const
}

export function useGetApi1CompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['companies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['companies']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['companies']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['1']['companies']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1CompaniesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['companies']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].companies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1CompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['companies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['companies']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['companies']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['1']['companies']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1CompaniesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['companies']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].companies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ItemsKey(
  options: Parameters<(typeof client.api)['1']['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/items', keyArgs] as const
}

export function useGetApi1Items<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['items']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['items']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1Items<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['items']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['items']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1ItemsKey() {
  return ['api', '/api/1/items', 'POST'] as const
}

export function usePostApi1Items<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['items']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['items']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['items']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1ItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['items']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['items']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['items']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['items']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1ItemsIdKey(
  params: Parameters<(typeof client.api)['1']['items']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['items']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/items/{id}', params, keyArgs] as const
}

export function useGetApi1ItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['items']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ItemsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].items(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['items']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ItemsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].items(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1ItemsIdKey() {
  return ['api', '/api/1/items/{id}', 'PUT'] as const
}

export function usePutApi1ItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['items']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['items']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1ItemsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['items']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['items']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['items']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['1']['items']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].items(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1ItemsIdKey() {
  return ['api', '/api/1/items/{id}', 'DELETE'] as const
}

export function useDeleteApi1ItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['items']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['items']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1ItemsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['items']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['items']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['items']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['1']['items']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.api)['1']['items']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].items(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApi1ItemsCodeUpsertKey() {
  return ['api', '/api/1/items/code/upsert', 'PUT'] as const
}

export function usePutApi1ItemsCodeUpsert<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['items']['code']['upsert']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['items']['code']['upsert']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['items']['code']['upsert']['put']>[0]
      options?: Parameters<(typeof client.api)['1']['items']['code']['upsert']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1ItemsCodeUpsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['items']['code']['upsert']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['items']['code']['upsert']['put']>[0]
        options?: Parameters<(typeof client.api)['1']['items']['code']['upsert']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['items']['code']['upsert']['put']>[0]
            options?: Parameters<(typeof client.api)['1']['items']['code']['upsert']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].items.code.upsert.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1TaxesCodesKey() {
  return ['api', '/api/1/taxes/codes'] as const
}

export function useGetApi1TaxesCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['taxes']['codes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['taxes']['codes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['1']['taxes']['codes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApi1TaxesCodesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['taxes']['codes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].taxes.codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1TaxesCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['taxes']['codes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['taxes']['codes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['1']['taxes']['codes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApi1TaxesCodesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['taxes']['codes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].taxes.codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1TaxesCodesCodeKey(
  params: Parameters<(typeof client.api)['1']['taxes']['codes']>[0],
) {
  return ['api', '/api/1/taxes/codes/{code}', params] as const
}

export function useGetApi1TaxesCodesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['taxes']['codes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1TaxesCodesCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].taxes.codes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1TaxesCodesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['taxes']['codes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1TaxesCodesCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['codes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].taxes.codes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1TaxesCompaniesCompanyIdKey(
  params: Parameters<(typeof client.api)['1']['taxes']['companies']>[0],
  options?: Parameters<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/taxes/companies/{company_id}', params, keyArgs] as const
}

export function useGetApi1TaxesCompaniesCompanyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['taxes']['companies']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1TaxesCompaniesCompanyIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].taxes.companies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1TaxesCompaniesCompanyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['taxes']['companies']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1TaxesCompaniesCompanyIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['taxes']['companies']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].taxes.companies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1WalletablesKey(
  options: Parameters<(typeof client.api)['1']['walletables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/walletables', keyArgs] as const
}

export function useGetApi1Walletables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['walletables']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['walletables']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['walletables']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1WalletablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['walletables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].walletables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1Walletables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['walletables']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['walletables']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['walletables']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1WalletablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['walletables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].walletables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1WalletablesKey() {
  return ['api', '/api/1/walletables', 'POST'] as const
}

export function usePostApi1Walletables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['walletables']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['walletables']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['walletables']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['walletables']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1WalletablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['walletables']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['walletables']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['walletables']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['walletables']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['walletables']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].walletables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1WalletablesTypeIdKey(
  params: Parameters<(typeof client.api)['1']['walletables']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['walletables']>>[0],
  options: Parameters<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/walletables/{type}/{id}', params, params2, keyArgs] as const
}

export function useGetApi1WalletablesTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['walletables']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['walletables']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1WalletablesTypeIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1']
          .walletables(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1WalletablesTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['walletables']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['walletables']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1WalletablesTypeIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1']
          .walletables(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1WalletablesTypeIdKey() {
  return ['api', '/api/1/walletables/{type}/{id}', 'PUT'] as const
}

export function usePutApi1WalletablesTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['walletables']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['walletables']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1WalletablesTypeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']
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
              ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .walletables(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1WalletablesTypeIdKey() {
  return ['api', '/api/1/walletables/{type}/{id}', 'DELETE'] as const
}

export function useDeleteApi1WalletablesTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['walletables']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['walletables']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1WalletablesTypeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']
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
              ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client.api)['1']['walletables']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .walletables(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1BanksKey(
  options?: Parameters<(typeof client.api)['1']['banks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/banks', keyArgs] as const
}

export function useGetApi1Banks<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['banks']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['banks']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['1']['banks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1BanksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['banks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].banks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1Banks<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['banks']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.api)['1']['banks']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['1']['banks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1BanksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['banks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].banks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1BanksIdKey(params: Parameters<(typeof client.api)['1']['banks']>[0]) {
  return ['api', '/api/1/banks/{id}', params] as const
}

export function useGetApi1BanksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['banks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['banks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['banks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['1']['banks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApi1BanksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['banks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].banks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1BanksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['banks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['banks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['banks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['1']['banks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApi1BanksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['banks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].banks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1TransfersKey(
  options: Parameters<(typeof client.api)['1']['transfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/transfers', keyArgs] as const
}

export function useGetApi1Transfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['transfers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['transfers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['transfers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1TransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['transfers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].transfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1Transfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['transfers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['transfers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['transfers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1TransfersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['transfers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].transfers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1TransfersKey() {
  return ['api', '/api/1/transfers', 'POST'] as const
}

export function usePostApi1Transfers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['transfers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['transfers']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['transfers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1TransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['transfers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['transfers']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['transfers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['transfers']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['transfers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].transfers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1TransfersIdKey(
  params: Parameters<(typeof client.api)['1']['transfers']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/transfers/{id}', params, keyArgs] as const
}

export function useGetApi1TransfersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['transfers']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1TransfersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1TransfersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['transfers']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1TransfersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].transfers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1TransfersIdKey() {
  return ['api', '/api/1/transfers/{id}', 'PUT'] as const
}

export function usePutApi1TransfersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['transfers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1TransfersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].transfers(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1TransfersIdKey() {
  return ['api', '/api/1/transfers/{id}', 'DELETE'] as const
}

export function useDeleteApi1TransfersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['transfers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1TransfersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['transfers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.api)['1']['transfers']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .transfers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1WalletTxnsKey(
  options: Parameters<(typeof client.api)['1']['wallet_txns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/wallet_txns', keyArgs] as const
}

export function useGetApi1WalletTxns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['wallet_txns']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1WalletTxnsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].wallet_txns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1WalletTxns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['wallet_txns']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1WalletTxnsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].wallet_txns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1WalletTxnsKey() {
  return ['api', '/api/1/wallet_txns', 'POST'] as const
}

export function usePostApi1WalletTxns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['wallet_txns']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['wallet_txns']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1WalletTxnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['wallet_txns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['wallet_txns']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['wallet_txns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['wallet_txns']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['wallet_txns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].wallet_txns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1WalletTxnsIdKey(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/wallet_txns/{id}', params, keyArgs] as const
}

export function useGetApi1WalletTxnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1WalletTxnsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].wallet_txns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1WalletTxnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1WalletTxnsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].wallet_txns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApi1WalletTxnsIdKey() {
  return ['api', '/api/1/wallet_txns/{id}', 'DELETE'] as const
}

export function useDeleteApi1WalletTxnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1WalletTxnsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .wallet_txns(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApi1WalletTxnsIdReconcileKey() {
  return ['api', '/api/1/wallet_txns/{id}/reconcile', 'POST'] as const
}

export function usePostApi1WalletTxnsIdReconcile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1WalletTxnsIdReconcileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']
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
              ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['wallet_txns']>['reconcile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .wallet_txns(params)
          .reconcile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApi1WalletTxnsIdCreateDealKey() {
  return ['api', '/api/1/wallet_txns/{id}/create_deal', 'POST'] as const
}

export function usePostApi1WalletTxnsIdCreateDeal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1WalletTxnsIdCreateDealKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']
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
              ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['wallet_txns']>['create_deal']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .wallet_txns(params)
          .create_deal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApi1WalletTxnsIdCreateTransferKey() {
  return ['api', '/api/1/wallet_txns/{id}/create_transfer', 'POST'] as const
}

export function usePostApi1WalletTxnsIdCreateTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1WalletTxnsIdCreateTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']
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
              ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['wallet_txns']>['create_transfer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .wallet_txns(params)
          .create_transfer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApi1WalletTxnsIdCreatePrivateDealKey() {
  return ['api', '/api/1/wallet_txns/{id}/create_private_deal', 'POST'] as const
}

export function usePostApi1WalletTxnsIdCreatePrivateDeal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1WalletTxnsIdCreatePrivateDealKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']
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
              ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['wallet_txns']>['create_private_deal']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .wallet_txns(params)
          .create_private_deal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApi1WalletTxnsIdIgnoreKey() {
  return ['api', '/api/1/wallet_txns/{id}/ignore', 'POST'] as const
}

export function usePostApi1WalletTxnsIdIgnore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1WalletTxnsIdIgnoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']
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
              ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['wallet_txns']>['ignore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .wallet_txns(params)
          .ignore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApi1WalletTxnsIdResetKey() {
  return ['api', '/api/1/wallet_txns/{id}/reset', 'POST'] as const
}

export function usePostApi1WalletTxnsIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['wallet_txns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1WalletTxnsIdResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']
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
              ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['wallet_txns']>['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .wallet_txns(params)
          .reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1JournalsKey(
  options: Parameters<(typeof client.api)['1']['journals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/journals', keyArgs] as const
}

export function useGetApi1Journals<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['journals']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['journals']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['journals']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1JournalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['journals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].journals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1Journals<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['journals']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['journals']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['journals']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1JournalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['journals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].journals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1JournalsReportsIdStatusKey(
  params: Parameters<(typeof client.api)['1']['journals']['reports']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/journals/reports/{id}/status', params, keyArgs] as const
}

export function useGetApi1JournalsReportsIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['journals']['reports']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1JournalsReportsIdStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].journals
          .reports(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1JournalsReportsIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['journals']['reports']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1JournalsReportsIdStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].journals
          .reports(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1JournalsReportsIdDownloadKey(
  params: Parameters<(typeof client.api)['1']['journals']['reports']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/journals/reports/{id}/download', params, keyArgs] as const
}

export function useGetApi1JournalsReportsIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['journals']['reports']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1JournalsReportsIdDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].journals
          .reports(params)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1JournalsReportsIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['journals']['reports']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1JournalsReportsIdDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['journals']['reports']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].journals
          .reports(params)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1JournalsSearchKey() {
  return ['api', '/api/1/journals/search', 'POST'] as const
}

export function usePostApi1JournalsSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['journals']['search']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['journals']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['journals']['search']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['journals']['search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1JournalsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['journals']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['journals']['search']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['journals']['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['journals']['search']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['journals']['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].journals.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1ReportsTrialBsKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_bs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_bs', keyArgs] as const
}

export function useGetApi1ReportsTrialBs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_bs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialBsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_bs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialBs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_bs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialBsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_bs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialBsTwoYearsKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_bs_two_years', keyArgs] as const
}

export function useGetApi1ReportsTrialBsTwoYears<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialBsTwoYearsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_bs_two_years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialBsTwoYears<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialBsTwoYearsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_two_years']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_bs_two_years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialBsThreeYearsKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_bs_three_years', keyArgs] as const
}

export function useGetApi1ReportsTrialBsThreeYears<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialBsThreeYearsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_bs_three_years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialBsThreeYears<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialBsThreeYearsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_bs_three_years']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_bs_three_years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialPlKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_pl', keyArgs] as const
}

export function useGetApi1ReportsTrialPl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialPlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_pl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialPl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialPlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_pl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialPlTwoYearsKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_pl_two_years', keyArgs] as const
}

export function useGetApi1ReportsTrialPlTwoYears<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialPlTwoYearsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_pl_two_years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialPlTwoYears<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialPlTwoYearsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_two_years']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_pl_two_years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialPlThreeYearsKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_pl_three_years', keyArgs] as const
}

export function useGetApi1ReportsTrialPlThreeYears<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialPlThreeYearsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_pl_three_years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialPlThreeYears<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialPlThreeYearsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_three_years']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_pl_three_years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialPlSectionsKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_pl_sections', keyArgs] as const
}

export function useGetApi1ReportsTrialPlSections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialPlSectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_pl_sections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialPlSections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialPlSectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_sections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_pl_sections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialPlSegment1TagsKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_pl_segment_1_tags', keyArgs] as const
}

export function useGetApi1ReportsTrialPlSegment1Tags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialPlSegment1TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_pl_segment_1_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialPlSegment1Tags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialPlSegment1TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_1_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_pl_segment_1_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialPlSegment2TagsKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_pl_segment_2_tags', keyArgs] as const
}

export function useGetApi1ReportsTrialPlSegment2Tags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialPlSegment2TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_pl_segment_2_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialPlSegment2Tags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialPlSegment2TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_2_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_pl_segment_2_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialPlSegment3TagsKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_pl_segment_3_tags', keyArgs] as const
}

export function useGetApi1ReportsTrialPlSegment3Tags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialPlSegment3TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_pl_segment_3_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialPlSegment3Tags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialPlSegment3TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_pl_segment_3_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_pl_segment_3_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialCrKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_cr', keyArgs] as const
}

export function useGetApi1ReportsTrialCr<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialCrKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_cr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialCr<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialCrKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_cr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialCrTwoYearsKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_cr_two_years', keyArgs] as const
}

export function useGetApi1ReportsTrialCrTwoYears<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialCrTwoYearsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_cr_two_years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialCrTwoYears<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialCrTwoYearsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_two_years']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_cr_two_years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialCrThreeYearsKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_cr_three_years', keyArgs] as const
}

export function useGetApi1ReportsTrialCrThreeYears<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialCrThreeYearsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_cr_three_years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialCrThreeYears<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialCrThreeYearsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_three_years']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_cr_three_years.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialCrSectionsKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_cr_sections', keyArgs] as const
}

export function useGetApi1ReportsTrialCrSections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialCrSectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_cr_sections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialCrSections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialCrSectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_sections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.trial_cr_sections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialCrSegment1TagsKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_cr_segment_1_tags', keyArgs] as const
}

export function useGetApi1ReportsTrialCrSegment1Tags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialCrSegment1TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_cr_segment_1_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialCrSegment1Tags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialCrSegment1TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_1_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_cr_segment_1_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialCrSegment2TagsKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_cr_segment_2_tags', keyArgs] as const
}

export function useGetApi1ReportsTrialCrSegment2Tags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialCrSegment2TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_cr_segment_2_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialCrSegment2Tags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialCrSegment2TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_2_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_cr_segment_2_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsTrialCrSegment3TagsKey(
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/trial_cr_segment_3_tags', keyArgs] as const
}

export function useGetApi1ReportsTrialCrSegment3Tags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialCrSegment3TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_cr_segment_3_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsTrialCrSegment3Tags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsTrialCrSegment3TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['trial_cr_segment_3_tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].reports.trial_cr_segment_3_tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReportsGeneralLedgersKey(
  options: Parameters<(typeof client.api)['1']['reports']['general_ledgers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/reports/general_ledgers', keyArgs] as const
}

export function useGetApi1ReportsGeneralLedgers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['general_ledgers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['general_ledgers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['general_ledgers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsGeneralLedgersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['general_ledgers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.general_ledgers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReportsGeneralLedgers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['reports']['general_ledgers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['reports']['general_ledgers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['reports']['general_ledgers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReportsGeneralLedgersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['reports']['general_ledgers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].reports.general_ledgers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ReceiptsKey(
  options: Parameters<(typeof client.api)['1']['receipts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/receipts', keyArgs] as const
}

export function useGetApi1Receipts<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['receipts']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['receipts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['receipts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReceiptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['receipts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1Receipts<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['1']['receipts']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['receipts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['receipts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReceiptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['receipts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1ReceiptsKey() {
  return ['api', '/api/1/receipts', 'POST'] as const
}

export function usePostApi1Receipts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['receipts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['receipts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['receipts']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['receipts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1ReceiptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['receipts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['receipts']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['receipts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['receipts']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['receipts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].receipts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1ReceiptsIdKey(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/receipts/{id}', params, keyArgs] as const
}

export function useGetApi1ReceiptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReceiptsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReceiptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReceiptsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1ReceiptsIdKey() {
  return ['api', '/api/1/receipts/{id}', 'PUT'] as const
}

export function usePutApi1ReceiptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1ReceiptsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].receipts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1ReceiptsIdKey() {
  return ['api', '/api/1/receipts/{id}', 'DELETE'] as const
}

export function useDeleteApi1ReceiptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1ReceiptsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].receipts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1ReceiptsIdDownloadKey(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/receipts/{id}/download', params, keyArgs] as const
}

export function useGetApi1ReceiptsIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReceiptsIdDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].receipts(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ReceiptsIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['receipts']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ReceiptsIdDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['receipts']>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].receipts(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ExpenseApplicationsKey(
  options: Parameters<(typeof client.api)['1']['expense_applications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/expense_applications', keyArgs] as const
}

export function useGetApi1ExpenseApplications<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['expense_applications']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ExpenseApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].expense_applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ExpenseApplications<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['expense_applications']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ExpenseApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].expense_applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1ExpenseApplicationsKey() {
  return ['api', '/api/1/expense_applications', 'POST'] as const
}

export function usePostApi1ExpenseApplications<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['expense_applications']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['expense_applications']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1ExpenseApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['expense_applications']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['expense_applications']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['expense_applications']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['expense_applications']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].expense_applications.post(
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

export function getGetApi1ExpenseApplicationsIdKey(
  params: Parameters<(typeof client.api)['1']['expense_applications']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/expense_applications/{id}', params, keyArgs] as const
}

export function useGetApi1ExpenseApplicationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ExpenseApplicationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1']
          .expense_applications(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ExpenseApplicationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ExpenseApplicationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1']
          .expense_applications(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1ExpenseApplicationsIdKey() {
  return ['api', '/api/1/expense_applications/{id}', 'PUT'] as const
}

export function usePutApi1ExpenseApplicationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1ExpenseApplicationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['expense_applications']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .expense_applications(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1ExpenseApplicationsIdKey() {
  return ['api', '/api/1/expense_applications/{id}', 'DELETE'] as const
}

export function useDeleteApi1ExpenseApplicationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['delete']>[0]
        options: Parameters<
          ReturnType<(typeof client.api)['1']['expense_applications']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1ExpenseApplicationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['expense_applications']>['delete']>[0]
        options: Parameters<
          ReturnType<(typeof client.api)['1']['expense_applications']>['delete']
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
              ReturnType<(typeof client.api)['1']['expense_applications']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api)['1']['expense_applications']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .expense_applications(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApi1ExpenseApplicationsIdActionsKey() {
  return ['api', '/api/1/expense_applications/{id}/actions', 'POST'] as const
}

export function usePostApi1ExpenseApplicationsIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1ExpenseApplicationsIdActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']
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
              ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['expense_applications']>['actions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .expense_applications(params)
          .actions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApi1ExpenseApplicationsIdParentApprovableRequestsKey() {
  return ['api', '/api/1/expense_applications/{id}/parent_approvable_requests', 'PUT'] as const
}

export function usePutApi1ExpenseApplicationsIdParentApprovableRequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api)['1']['expense_applications']
        >['parent_approvable_requests']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api)['1']['expense_applications']
            >['parent_approvable_requests']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.api)['1']['expense_applications']
          >['parent_approvable_requests']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.api)['1']['expense_applications']
          >['parent_approvable_requests']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1ExpenseApplicationsIdParentApprovableRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api)['1']['expense_applications']
            >['parent_approvable_requests']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.api)['1']['expense_applications']
          >['parent_approvable_requests']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.api)['1']['expense_applications']
          >['parent_approvable_requests']['put']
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
                (typeof client.api)['1']['expense_applications']
              >['parent_approvable_requests']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.api)['1']['expense_applications']
              >['parent_approvable_requests']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .expense_applications(params)
          .parent_approvable_requests.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1ExpenseApplicationsCurrenciesKey(
  options: Parameters<(typeof client.api)['1']['expense_applications']['currencies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/expense_applications/currencies', keyArgs] as const
}

export function useGetApi1ExpenseApplicationsCurrencies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['expense_applications']['currencies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ExpenseApplicationsCurrenciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].expense_applications.currencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ExpenseApplicationsCurrencies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['expense_applications']['currencies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ExpenseApplicationsCurrenciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].expense_applications.currencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1ExpenseApplicationsCurrenciesKey() {
  return ['api', '/api/1/expense_applications/currencies', 'POST'] as const
}

export function usePostApi1ExpenseApplicationsCurrencies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['expense_applications']['currencies']['post']>[0]
      options?: Parameters<
        (typeof client.api)['1']['expense_applications']['currencies']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1ExpenseApplicationsCurrenciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['expense_applications']['currencies']['post']>[0]
        options?: Parameters<
          (typeof client.api)['1']['expense_applications']['currencies']['post']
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
              (typeof client.api)['1']['expense_applications']['currencies']['post']
            >[0]
            options?: Parameters<
              (typeof client.api)['1']['expense_applications']['currencies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].expense_applications.currencies.post(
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

export function getGetApi1ExpenseApplicationsCurrenciesIdKey(
  params: Parameters<(typeof client.api)['1']['expense_applications']['currencies']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/expense_applications/currencies/{id}', params, keyArgs] as const
}

export function useGetApi1ExpenseApplicationsCurrenciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']['currencies']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ExpenseApplicationsCurrenciesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].expense_applications
          .currencies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ExpenseApplicationsCurrenciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']['currencies']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ExpenseApplicationsCurrenciesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].expense_applications
          .currencies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1ExpenseApplicationsCurrenciesIdKey() {
  return ['api', '/api/1/expense_applications/currencies/{id}', 'PUT'] as const
}

export function usePutApi1ExpenseApplicationsCurrenciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']['currencies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1ExpenseApplicationsCurrenciesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']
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
              ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].expense_applications
          .currencies(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1ExpenseApplicationsCurrenciesIdKey() {
  return ['api', '/api/1/expense_applications/currencies/{id}', 'DELETE'] as const
}

export function useDeleteApi1ExpenseApplicationsCurrenciesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_applications']['currencies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1ExpenseApplicationsCurrenciesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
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
              ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api)['1']['expense_applications']['currencies']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].expense_applications
          .currencies(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1ExpenseApplicationsFormKey(
  options: Parameters<(typeof client.api)['1']['expense_applications']['form']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/expense_applications/form', keyArgs] as const
}

export function useGetApi1ExpenseApplicationsForm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['expense_applications']['form']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ExpenseApplicationsFormKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].expense_applications.form.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ExpenseApplicationsForm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['expense_applications']['form']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ExpenseApplicationsFormKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].expense_applications.form.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1ExpenseApplicationsFormKey() {
  return ['api', '/api/1/expense_applications/form', 'PUT'] as const
}

export function usePutApi1ExpenseApplicationsForm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['expense_applications']['form']['put']>[0]
      options?: Parameters<(typeof client.api)['1']['expense_applications']['form']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1ExpenseApplicationsFormKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['expense_applications']['form']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['expense_applications']['form']['put']>[0]
        options?: Parameters<(typeof client.api)['1']['expense_applications']['form']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['expense_applications']['form']['put']>[0]
            options?: Parameters<(typeof client.api)['1']['expense_applications']['form']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].expense_applications.form.put(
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

export function getPostApi1ExpenseApplicationsAmountCalculationsKey() {
  return ['api', '/api/1/expense_applications/amount_calculations', 'POST'] as const
}

export function usePostApi1ExpenseApplicationsAmountCalculations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_applications']['amount_calculations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api)['1']['expense_applications']['amount_calculations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.api)['1']['expense_applications']['amount_calculations']['post']
      >[0]
      options?: Parameters<
        (typeof client.api)['1']['expense_applications']['amount_calculations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1ExpenseApplicationsAmountCalculationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api)['1']['expense_applications']['amount_calculations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.api)['1']['expense_applications']['amount_calculations']['post']
        >[0]
        options?: Parameters<
          (typeof client.api)['1']['expense_applications']['amount_calculations']['post']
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
              (typeof client.api)['1']['expense_applications']['amount_calculations']['post']
            >[0]
            options?: Parameters<
              (typeof client.api)['1']['expense_applications']['amount_calculations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].expense_applications.amount_calculations.post(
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

export function getGetApi1ExpenseApplicationLineTemplatesKey(
  options: Parameters<(typeof client.api)['1']['expense_application_line_templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/expense_application_line_templates', keyArgs] as const
}

export function useGetApi1ExpenseApplicationLineTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_application_line_templates']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_application_line_templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['expense_application_line_templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ExpenseApplicationLineTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['expense_application_line_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].expense_application_line_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ExpenseApplicationLineTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_application_line_templates']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_application_line_templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['expense_application_line_templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ExpenseApplicationLineTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['expense_application_line_templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['1'].expense_application_line_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1ExpenseApplicationLineTemplatesKey() {
  return ['api', '/api/1/expense_application_line_templates', 'POST'] as const
}

export function usePostApi1ExpenseApplicationLineTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['1']['expense_application_line_templates']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['expense_application_line_templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['expense_application_line_templates']['post']>[0]
      options?: Parameters<
        (typeof client.api)['1']['expense_application_line_templates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1ExpenseApplicationLineTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['expense_application_line_templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['expense_application_line_templates']['post']>[0]
        options?: Parameters<
          (typeof client.api)['1']['expense_application_line_templates']['post']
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
              (typeof client.api)['1']['expense_application_line_templates']['post']
            >[0]
            options?: Parameters<
              (typeof client.api)['1']['expense_application_line_templates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].expense_application_line_templates.post(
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

export function getGetApi1ExpenseApplicationLineTemplatesIdKey(
  params: Parameters<(typeof client.api)['1']['expense_application_line_templates']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/expense_application_line_templates/{id}', params, keyArgs] as const
}

export function useGetApi1ExpenseApplicationLineTemplatesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_application_line_templates']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ExpenseApplicationLineTemplatesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1']
          .expense_application_line_templates(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ExpenseApplicationLineTemplatesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_application_line_templates']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ExpenseApplicationLineTemplatesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1']
          .expense_application_line_templates(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1ExpenseApplicationLineTemplatesIdKey() {
  return ['api', '/api/1/expense_application_line_templates/{id}', 'PUT'] as const
}

export function usePutApi1ExpenseApplicationLineTemplatesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_application_line_templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1ExpenseApplicationLineTemplatesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']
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
              ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .expense_application_line_templates(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1ExpenseApplicationLineTemplatesIdKey() {
  return ['api', '/api/1/expense_application_line_templates/{id}', 'DELETE'] as const
}

export function useDeleteApi1ExpenseApplicationLineTemplatesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['expense_application_line_templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1ExpenseApplicationLineTemplatesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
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
              ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api)['1']['expense_application_line_templates']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .expense_application_line_templates(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1PaymentRequestsKey(
  options: Parameters<(typeof client.api)['1']['payment_requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/payment_requests', keyArgs] as const
}

export function useGetApi1PaymentRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['payment_requests']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PaymentRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].payment_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1PaymentRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['payment_requests']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PaymentRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].payment_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1PaymentRequestsKey() {
  return ['api', '/api/1/payment_requests', 'POST'] as const
}

export function usePostApi1PaymentRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['payment_requests']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['payment_requests']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1PaymentRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['payment_requests']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['payment_requests']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['payment_requests']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['payment_requests']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['payment_requests']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].payment_requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1PaymentRequestsIdKey(
  params: Parameters<(typeof client.api)['1']['payment_requests']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/payment_requests/{id}', params, keyArgs] as const
}

export function useGetApi1PaymentRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['payment_requests']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PaymentRequestsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].payment_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1PaymentRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['payment_requests']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PaymentRequestsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].payment_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1PaymentRequestsIdKey() {
  return ['api', '/api/1/payment_requests/{id}', 'PUT'] as const
}

export function usePutApi1PaymentRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['payment_requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1PaymentRequestsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .payment_requests(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1PaymentRequestsIdKey() {
  return ['api', '/api/1/payment_requests/{id}', 'DELETE'] as const
}

export function useDeleteApi1PaymentRequestsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['payment_requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1PaymentRequestsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['1']['payment_requests']>['delete']>[0]
            options: Parameters<
              ReturnType<(typeof client.api)['1']['payment_requests']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .payment_requests(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApi1PaymentRequestsIdActionsKey() {
  return ['api', '/api/1/payment_requests/{id}/actions', 'POST'] as const
}

export function usePostApi1PaymentRequestsIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['payment_requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1PaymentRequestsIdActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']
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
              ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['payment_requests']>['actions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .payment_requests(params)
          .actions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1ApprovalRequestsKey(
  options: Parameters<(typeof client.api)['1']['approval_requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/approval_requests', keyArgs] as const
}

export function useGetApi1ApprovalRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['approval_requests']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ApprovalRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].approval_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ApprovalRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['approval_requests']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ApprovalRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].approval_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1ApprovalRequestsKey() {
  return ['api', '/api/1/approval_requests', 'POST'] as const
}

export function usePostApi1ApprovalRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['approval_requests']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['approval_requests']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1ApprovalRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['approval_requests']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['approval_requests']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['approval_requests']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['approval_requests']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].approval_requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1ApprovalRequestsIdKey(
  params: Parameters<(typeof client.api)['1']['approval_requests']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/approval_requests/{id}', params, keyArgs] as const
}

export function useGetApi1ApprovalRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ApprovalRequestsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].approval_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ApprovalRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ApprovalRequestsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].approval_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1ApprovalRequestsIdKey() {
  return ['api', '/api/1/approval_requests/{id}', 'PUT'] as const
}

export function usePutApi1ApprovalRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1ApprovalRequestsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['approval_requests']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .approval_requests(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1ApprovalRequestsIdKey() {
  return ['api', '/api/1/approval_requests/{id}', 'DELETE'] as const
}

export function useDeleteApi1ApprovalRequestsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1ApprovalRequestsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']>['delete']>[1]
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
              ReturnType<(typeof client.api)['1']['approval_requests']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api)['1']['approval_requests']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .approval_requests(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApi1ApprovalRequestsIdActionsKey() {
  return ['api', '/api/1/approval_requests/{id}/actions', 'POST'] as const
}

export function usePostApi1ApprovalRequestsIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1ApprovalRequestsIdActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']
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
              ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['approval_requests']>['actions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .approval_requests(params)
          .actions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1ApprovalRequestsFormsKey(
  options: Parameters<(typeof client.api)['1']['approval_requests']['forms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/approval_requests/forms', keyArgs] as const
}

export function useGetApi1ApprovalRequestsForms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['forms']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['forms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['approval_requests']['forms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ApprovalRequestsFormsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['forms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].approval_requests.forms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ApprovalRequestsForms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['forms']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['forms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['approval_requests']['forms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ApprovalRequestsFormsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['approval_requests']['forms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].approval_requests.forms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ApprovalRequestsFormsIdKey(
  params: Parameters<(typeof client.api)['1']['approval_requests']['forms']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/approval_requests/forms/{id}', params, keyArgs] as const
}

export function useGetApi1ApprovalRequestsFormsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']['forms']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ApprovalRequestsFormsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].approval_requests
          .forms(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ApprovalRequestsFormsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_requests']['forms']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ApprovalRequestsFormsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['approval_requests']['forms']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].approval_requests
          .forms(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1PurchaseRequestsKey(
  options: Parameters<(typeof client.api)['1']['purchase_requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/purchase_requests', keyArgs] as const
}

export function useGetApi1PurchaseRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['purchase_requests']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PurchaseRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].purchase_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1PurchaseRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['purchase_requests']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PurchaseRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].purchase_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1PurchaseRequestsKey() {
  return ['api', '/api/1/purchase_requests', 'POST'] as const
}

export function usePostApi1PurchaseRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['purchase_requests']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['purchase_requests']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1PurchaseRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['purchase_requests']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['purchase_requests']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['purchase_requests']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['purchase_requests']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].purchase_requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1PurchaseRequestsIdKey(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/purchase_requests/{id}', params, keyArgs] as const
}

export function useGetApi1PurchaseRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PurchaseRequestsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].purchase_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1PurchaseRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PurchaseRequestsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].purchase_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1PurchaseRequestsIdKey() {
  return ['api', '/api/1/purchase_requests/{id}', 'PUT'] as const
}

export function usePutApi1PurchaseRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1PurchaseRequestsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['purchase_requests']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .purchase_requests(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1PurchaseRequestsIdKey() {
  return ['api', '/api/1/purchase_requests/{id}', 'DELETE'] as const
}

export function useDeleteApi1PurchaseRequestsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1PurchaseRequestsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']>[1]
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
              ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api)['1']['purchase_requests']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .purchase_requests(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1PurchaseRequestsFormsKey(
  options: Parameters<(typeof client.api)['1']['purchase_requests']['forms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/purchase_requests/forms', keyArgs] as const
}

export function useGetApi1PurchaseRequestsForms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['purchase_requests']['forms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PurchaseRequestsFormsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].purchase_requests.forms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1PurchaseRequestsForms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['purchase_requests']['forms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PurchaseRequestsFormsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].purchase_requests.forms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1PurchaseRequestsFormsIdKey(
  params: Parameters<(typeof client.api)['1']['purchase_requests']['forms']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/purchase_requests/forms/{id}', params, keyArgs] as const
}

export function useGetApi1PurchaseRequestsFormsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']['forms']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PurchaseRequestsFormsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].purchase_requests
          .forms(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1PurchaseRequestsFormsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']['forms']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PurchaseRequestsFormsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']['forms']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].purchase_requests
          .forms(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1PurchaseRequestsIdActionsKey() {
  return ['api', '/api/1/purchase_requests/{id}/actions', 'POST'] as const
}

export function usePostApi1PurchaseRequestsIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1PurchaseRequestsIdActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']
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
              ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['purchase_requests']>['actions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .purchase_requests(params)
          .actions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetKey(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/1/purchase_requests/{purchase_request_id}/purchase_budget',
    params,
    keyArgs,
  ] as const
}

export function useGetApi1PurchaseRequestsPurchaseRequestIdPurchaseBudget<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1']
          .purchase_requests(params)
          .purchase_budget.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1PurchaseRequestsPurchaseRequestIdPurchaseBudget<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['purchase_requests']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['purchase_requests']>['purchase_budget']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1']
          .purchase_requests(params)
          .purchase_budget.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ApprovalFlowRoutesKey(
  options: Parameters<(typeof client.api)['1']['approval_flow_routes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/approval_flow_routes', keyArgs] as const
}

export function useGetApi1ApprovalFlowRoutes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_flow_routes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['approval_flow_routes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['approval_flow_routes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ApprovalFlowRoutesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['approval_flow_routes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].approval_flow_routes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ApprovalFlowRoutes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['approval_flow_routes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['approval_flow_routes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['approval_flow_routes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ApprovalFlowRoutesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['approval_flow_routes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].approval_flow_routes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1ApprovalFlowRoutesIdKey(
  params: Parameters<(typeof client.api)['1']['approval_flow_routes']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/approval_flow_routes/{id}', params, keyArgs] as const
}

export function useGetApi1ApprovalFlowRoutesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_flow_routes']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ApprovalFlowRoutesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1']
          .approval_flow_routes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1ApprovalFlowRoutesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['approval_flow_routes']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1ApprovalFlowRoutesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['approval_flow_routes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1']
          .approval_flow_routes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApi1SegmentsSegmentIdTagsKey(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/segments/{segment_id}/tags', params, keyArgs] as const
}

export function useGetApi1SegmentsSegmentIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1SegmentsSegmentIdTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].segments(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1SegmentsSegmentIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1SegmentsSegmentIdTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].segments(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1SegmentsSegmentIdTagsKey() {
  return ['api', '/api/1/segments/{segment_id}/tags', 'POST'] as const
}

export function usePostApi1SegmentsSegmentIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1SegmentsSegmentIdTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['segments']>['tags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .segments(params)
          .tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApi1SegmentsSegmentIdTagsIdKey() {
  return ['api', '/api/1/segments/{segment_id}/tags/{id}', 'PUT'] as const
}

export function usePutApi1SegmentsSegmentIdTagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1SegmentsSegmentIdTagsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']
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
              ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .segments(params)
          .tags(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1SegmentsSegmentIdTagsIdKey() {
  return ['api', '/api/1/segments/{segment_id}/tags/{id}', 'DELETE'] as const
}

export function useDeleteApi1SegmentsSegmentIdTagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['1']['segments']>['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1SegmentsSegmentIdTagsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']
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
              ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .segments(params)
          .tags(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApi1SegmentsSegmentIdTagsCodeUpsertKey() {
  return ['api', '/api/1/segments/{segment_id}/tags/code/upsert', 'PUT'] as const
}

export function usePutApi1SegmentsSegmentIdTagsCodeUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['segments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1SegmentsSegmentIdTagsCodeUpsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']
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
              ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['1']['segments']>['tags']['code']['upsert']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .segments(params)
          .tags.code.upsert.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1FixedAssetsKey(
  options: Parameters<(typeof client.api)['1']['fixed_assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/fixed_assets', keyArgs] as const
}

export function useGetApi1FixedAssets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['fixed_assets']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['fixed_assets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['fixed_assets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1FixedAssetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['fixed_assets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].fixed_assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1FixedAssets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['fixed_assets']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['fixed_assets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['fixed_assets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1FixedAssetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['fixed_assets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].fixed_assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1AccountGroupsKey() {
  return ['api', '/api/1/account_groups', 'POST'] as const
}

export function usePostApi1AccountGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['account_groups']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['account_groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['account_groups']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['account_groups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1AccountGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['account_groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['account_groups']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['account_groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['account_groups']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['account_groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].account_groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1UserMatchersKey(
  options: Parameters<(typeof client.api)['1']['user_matchers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/user_matchers', keyArgs] as const
}

export function useGetApi1UserMatchers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['user_matchers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1UserMatchersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].user_matchers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1UserMatchers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['1']['user_matchers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1UserMatchersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].user_matchers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApi1UserMatchersKey() {
  return ['api', '/api/1/user_matchers', 'POST'] as const
}

export function usePostApi1UserMatchers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['user_matchers']['post']>[0]
      options: Parameters<(typeof client.api)['1']['user_matchers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1UserMatchersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['user_matchers']['post']>[0]
        options: Parameters<(typeof client.api)['1']['user_matchers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['user_matchers']['post']>[0]
            options: Parameters<(typeof client.api)['1']['user_matchers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].user_matchers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApi1UserMatchersIdKey(
  params: Parameters<(typeof client.api)['1']['user_matchers']>[0],
  options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/1/user_matchers/{id}', params, keyArgs] as const
}

export function useGetApi1UserMatchersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['user_matchers']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1UserMatchersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].user_matchers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApi1UserMatchersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['user_matchers']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApi1UserMatchersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['1'].user_matchers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApi1UserMatchersIdKey() {
  return ['api', '/api/1/user_matchers/{id}', 'PUT'] as const
}

export function usePutApi1UserMatchersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['user_matchers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApi1UserMatchersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>[0]
            options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .user_matchers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApi1UserMatchersIdKey() {
  return ['api', '/api/1/user_matchers/{id}', 'DELETE'] as const
}

export function useDeleteApi1UserMatchersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['1']['user_matchers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApi1UserMatchersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.api)['1']['user_matchers']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1']
          .user_matchers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApi1UserMatchersApplyKey() {
  return ['api', '/api/1/user_matchers/apply', 'POST'] as const
}

export function usePostApi1UserMatchersApply<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['apply']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['apply']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['1']['user_matchers']['apply']['post']>[0]
      options?: Parameters<(typeof client.api)['1']['user_matchers']['apply']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApi1UserMatchersApplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['1']['user_matchers']['apply']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['1']['user_matchers']['apply']['post']>[0]
        options?: Parameters<(typeof client.api)['1']['user_matchers']['apply']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['1']['user_matchers']['apply']['post']>[0]
            options?: Parameters<(typeof client.api)['1']['user_matchers']['apply']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['1'].user_matchers.apply.post(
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
