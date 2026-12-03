import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getGetCrmProperties202609ObjectTypeKey(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/properties/2026-09/{objectType}', params, keyArgs] as const
}

export function useGetCrmProperties202609ObjectType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmProperties202609ObjectTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.properties['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmProperties202609ObjectType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmProperties202609ObjectTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.properties['2026-09'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmProperties202609ObjectTypeKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}', 'POST'] as const
}

export function usePostCrmProperties202609ObjectType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmProperties202609ObjectTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.properties['2026-09'](params).post(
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

export function getPostCrmProperties202609ObjectTypeBatchArchiveKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/batch/archive', 'POST'] as const
}

export function usePostCrmProperties202609ObjectTypeBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmProperties202609ObjectTypeBatchArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']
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
              ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.properties['2026-09'](params).batch.archive.post(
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

export function getPostCrmProperties202609ObjectTypeBatchCreateKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/batch/create', 'POST'] as const
}

export function usePostCrmProperties202609ObjectTypeBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmProperties202609ObjectTypeBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']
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
              ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.properties['2026-09'](params).batch.create.post(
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

export function getPostCrmProperties202609ObjectTypeBatchReadKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/batch/read', 'POST'] as const
}

export function usePostCrmProperties202609ObjectTypeBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmProperties202609ObjectTypeBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']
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
              ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.properties['2026-09'](params).batch.read.post(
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

export function getGetCrmProperties202609ObjectTypeGroupsKey(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/properties/2026-09/{objectType}/groups', params, keyArgs] as const
}

export function useGetCrmProperties202609ObjectTypeGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmProperties202609ObjectTypeGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.properties['2026-09'](params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmProperties202609ObjectTypeGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmProperties202609ObjectTypeGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.properties['2026-09'](params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmProperties202609ObjectTypeGroupsKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/groups', 'POST'] as const
}

export function usePostCrmProperties202609ObjectTypeGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmProperties202609ObjectTypeGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']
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
              ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.properties['2026-09'](params).groups.post(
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

export function getGetCrmProperties202609ObjectTypeGroupsGroupNameKey(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/properties/2026-09/{objectType}/groups/{groupName}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCrmProperties202609ObjectTypeGroupsGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmProperties202609ObjectTypeGroupsGroupNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.properties['2026-09'](params)
          .groups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmProperties202609ObjectTypeGroupsGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmProperties202609ObjectTypeGroupsGroupNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.properties['2026-09'](params)
          .groups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmProperties202609ObjectTypeGroupsGroupNameKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/groups/{groupName}', 'DELETE'] as const
}

export function useDeleteCrmProperties202609ObjectTypeGroupsGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmProperties202609ObjectTypeGroupsGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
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
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.properties['2026-09'](params)
          .groups(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmProperties202609ObjectTypeGroupsGroupNameKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/groups/{groupName}', 'PATCH'] as const
}

export function usePatchCrmProperties202609ObjectTypeGroupsGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmProperties202609ObjectTypeGroupsGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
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
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.properties['2026-09'](params)
          .groups(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmProperties202609ObjectTypePropertyNameKey(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/properties/2026-09/{objectType}/{propertyName}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCrmProperties202609ObjectTypePropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmProperties202609ObjectTypePropertyNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.properties['2026-09'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmProperties202609ObjectTypePropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmProperties202609ObjectTypePropertyNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.properties['2026-09'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmProperties202609ObjectTypePropertyNameKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/{propertyName}', 'DELETE'] as const
}

export function useDeleteCrmProperties202609ObjectTypePropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmProperties202609ObjectTypePropertyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']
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
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.properties['2026-09'](params)(params2).delete(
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

export function getPatchCrmProperties202609ObjectTypePropertyNameKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/{propertyName}', 'PATCH'] as const
}

export function usePatchCrmProperties202609ObjectTypePropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmProperties202609ObjectTypePropertyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']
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
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.properties['2026-09'](params)(params2).patch(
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
