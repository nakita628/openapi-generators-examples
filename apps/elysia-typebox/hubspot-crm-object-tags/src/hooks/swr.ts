import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getGetCrmObjectTags202609ObjectTypeIdKey(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
) {
  return ['crm', '/crm/object-tags/2026-09/{objectTypeId}', params] as const
}

export function useGetCrmObjectTags202609ObjectTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjectTags202609ObjectTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['object-tags']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmObjectTags202609ObjectTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjectTags202609ObjectTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['object-tags']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmObjectTags202609ObjectTypeIdKey() {
  return ['crm', '/crm/object-tags/2026-09/{objectTypeId}', 'POST'] as const
}

export function usePostCrmObjectTags202609ObjectTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjectTags202609ObjectTypeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.crm)['object-tags']['2026-09']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm['object-tags']
          ['2026-09'](params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmObjectTags202609ObjectTypeIdTagIdKey(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>[0],
) {
  return ['crm', '/crm/object-tags/2026-09/{objectTypeId}/{tagId}', params, params2] as const
}

export function useGetCrmObjectTags202609ObjectTypeIdTagId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjectTags202609ObjectTypeIdTagIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['object-tags']
          ['2026-09'](params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmObjectTags202609ObjectTypeIdTagId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjectTags202609ObjectTypeIdTagIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['object-tags']
          ['2026-09'](params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCrmObjectTags202609ObjectTypeIdTagIdKey() {
  return ['crm', '/crm/object-tags/2026-09/{objectTypeId}/{tagId}', 'PUT'] as const
}

export function usePutCrmObjectTags202609ObjectTypeIdTagId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCrmObjectTags202609ObjectTypeIdTagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']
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
              ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm['object-tags']
          ['2026-09'](params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCrmObjectTags202609ObjectTypeIdTagIdKey() {
  return ['crm', '/crm/object-tags/2026-09/{objectTypeId}/{tagId}', 'DELETE'] as const
}

export function useDeleteCrmObjectTags202609ObjectTypeIdTagId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmObjectTags202609ObjectTypeIdTagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']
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
              ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm['object-tags']
          ['2026-09'](params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmObjectTags202609ObjectTypeIdTagIdKey() {
  return ['crm', '/crm/object-tags/2026-09/{objectTypeId}/{tagId}', 'PATCH'] as const
}

export function usePatchCrmObjectTags202609ObjectTypeIdTagId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['object-tags']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmObjectTags202609ObjectTypeIdTagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']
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
              ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm)['object-tags']['2026-09']>>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm['object-tags']
          ['2026-09'](params)(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
