import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getBoxKey() {
  return ['box'] as const
}

export function getBusinessGroupsKey() {
  return ['business-groups'] as const
}

export function getHubKey() {
  return ['hub'] as const
}

export function getMenusKey() {
  return ['menus'] as const
}

export function getProfileKey() {
  return ['profile'] as const
}

export function getRegistrationKey() {
  return ['registration'] as const
}

export function getSessionKey() {
  return ['session'] as const
}

export function getSpacesKey() {
  return ['spaces'] as const
}

export function getGetBoxMenusKey() {
  return ['box', '/box/menus'] as const
}

export function useGetBoxMenus<
  TError = Exclude<Awaited<ReturnType<typeof client.box.menus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.box.menus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.box.menus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBoxMenusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.box.menus.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.box.menus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBoxMenus<
  TError = Exclude<Awaited<ReturnType<typeof client.box.menus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.box.menus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.box.menus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBoxMenusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.box.menus.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.box.menus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBusinessGroupsKey(
  options?: Parameters<(typeof client)['business-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['business-groups', '/business-groups', keyArgs] as const
}

export function useGetBusinessGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-groups']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['business-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['business-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['business-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['business-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-groups']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['business-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['business-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['business-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['business-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBusinessGroupsKey() {
  return ['business-groups', '/business-groups', 'POST'] as const
}

export function usePostBusinessGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-groups']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['business-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['business-groups']['post']>[0]
      options?: Parameters<(typeof client)['business-groups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['business-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['business-groups']['post']>[0]
        options?: Parameters<(typeof client)['business-groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['business-groups']['post']>[0]
            options?: Parameters<(typeof client)['business-groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['business-groups'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBusinessGroupsKey() {
  return ['business-groups', '/business-groups', 'PATCH'] as const
}

export function usePatchBusinessGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-groups']['patch']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['business-groups']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['business-groups']['patch']>[0]
      options?: Parameters<(typeof client)['business-groups']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBusinessGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['business-groups']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['business-groups']['patch']>[0]
        options?: Parameters<(typeof client)['business-groups']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['business-groups']['patch']>[0]
            options?: Parameters<(typeof client)['business-groups']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['business-groups'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBusinessGroupsAllKey(
  options?: Parameters<(typeof client)['business-groups']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['business-groups', '/business-groups/all', keyArgs] as const
}

export function useGetBusinessGroupsAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['business-groups']['all']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessGroupsAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['business-groups'].all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessGroupsAll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['business-groups']['all']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessGroupsAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['business-groups'].all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBusinessGroupsIdKey(
  params: Parameters<(typeof client)['business-groups']>[0],
) {
  return ['business-groups', '/business-groups/{id}', params] as const
}

export function useGetBusinessGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['business-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['business-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessGroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['business-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['business-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['business-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessGroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['business-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBusinessGroupsIdSpacesKey(
  params: Parameters<(typeof client)['business-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['business-groups']>['spaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['business-groups', '/business-groups/{id}/spaces', params, keyArgs] as const
}

export function useGetBusinessGroupsIdSpaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['business-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['business-groups']>['spaces']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessGroupsIdSpacesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['business-groups'](params).spaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessGroupsIdSpaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['business-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['business-groups']>['spaces']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessGroupsIdSpacesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['business-groups'](params).spaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBusinessGroupsIdSpacesSpaceIdKey() {
  return ['business-groups', '/business-groups/{id}/spaces/{spaceId}', 'DELETE'] as const
}

export function useDeleteBusinessGroupsIdSpacesSpaceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['business-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['business-groups']>['spaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBusinessGroupsIdSpacesSpaceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']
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
              ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['business-groups'](params)
          .spaces(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpaceKey() {
  return [
    'business-groups',
    '/business-groups/{id}/spaces/{spaceId}/legal-entities/{personId}/customers/{folderId}/guest-in-space',
    'POST',
  ] as const
}

export function usePostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
          >['customers']
        >['guest-in-space']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['business-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['business-groups']>['spaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
    >['customers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['business-groups']>['spaces']
                >['legal-entities']
              >['customers']
            >['guest-in-space']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
            >['customers']
          >['guest-in-space']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
            >['customers']
          >['guest-in-space']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['business-groups']>['spaces']
                >['legal-entities']
              >['customers']
            >['guest-in-space']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
            >['customers']
          >['guest-in-space']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
            >['customers']
          >['guest-in-space']['post']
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
                  ReturnType<
                    ReturnType<(typeof client)['business-groups']>['spaces']
                  >['legal-entities']
                >['customers']
              >['guest-in-space']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client)['business-groups']>['spaces']
                  >['legal-entities']
                >['customers']
              >['guest-in-space']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['business-groups'](params)
          .spaces(params2)
          ['legal-entities'](params3)
          .customers(params4)
          ['guest-in-space'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpacesKey() {
  return [
    'business-groups',
    '/business-groups/{id}/spaces/{spaceId}/legal-entities/{personId}/customers/{folderId}/spaces',
    'POST',
  ] as const
}

export function usePostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
          >['customers']
        >['spaces']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['business-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['business-groups']>['spaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
    >['customers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['business-groups']>['spaces']
                >['legal-entities']
              >['customers']
            >['spaces']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
            >['customers']
          >['spaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
            >['customers']
          >['spaces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['business-groups']>['spaces']
                >['legal-entities']
              >['customers']
            >['spaces']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
            >['customers']
          >['spaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
            >['customers']
          >['spaces']['post']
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
                  ReturnType<
                    ReturnType<(typeof client)['business-groups']>['spaces']
                  >['legal-entities']
                >['customers']
              >['spaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client)['business-groups']>['spaces']
                  >['legal-entities']
                >['customers']
              >['spaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['business-groups'](params)
          .spaces(params2)
          ['legal-entities'](params3)
          .customers(params4)
          .spaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHubBusinessGroupsIdMenusKey(
  params: Parameters<(typeof client.hub)['business-groups']>[0],
) {
  return ['hub', '/hub/business-groups/{Id}/menus', params] as const
}

export function useGetHubBusinessGroupsIdMenus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.hub)['business-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHubBusinessGroupsIdMenusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub['business-groups'](params).menus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHubBusinessGroupsIdMenus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.hub)['business-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHubBusinessGroupsIdMenusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub['business-groups'](params).menus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostHubDocumentsKey() {
  return ['hub', '/hub/documents', 'POST'] as const
}

export function usePostHubDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.hub.documents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.hub.documents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.hub.documents.post>[0]
      options?: Parameters<typeof client.hub.documents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHubDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.hub.documents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.hub.documents.post>[0]
        options?: Parameters<typeof client.hub.documents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.hub.documents.post>[0]
            options?: Parameters<typeof client.hub.documents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.hub.documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHubMenusKey() {
  return ['hub', '/hub/menus'] as const
}

export function useGetHubMenus<
  TError = Exclude<Awaited<ReturnType<typeof client.hub.menus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hub.menus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.hub.menus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHubMenusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.hub.menus.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub.menus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHubMenus<
  TError = Exclude<Awaited<ReturnType<typeof client.hub.menus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hub.menus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.hub.menus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHubMenusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.hub.menus.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub.menus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHubMenusAllKey() {
  return ['hub', '/hub/menus/all'] as const
}

export function useGetHubMenusAll<
  TError = Exclude<Awaited<ReturnType<typeof client.hub.menus.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hub.menus.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.hub.menus.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHubMenusAllKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.hub.menus.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub.menus.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHubMenusAll<
  TError = Exclude<Awaited<ReturnType<typeof client.hub.menus.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hub.menus.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.hub.menus.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHubMenusAllKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.hub.menus.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub.menus.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostHubPayslipsKey() {
  return ['hub', '/hub/payslips', 'POST'] as const
}

export function usePostHubPayslips<
  TError = Exclude<Awaited<ReturnType<typeof client.hub.payslips.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.hub.payslips.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.hub.payslips.post>[0]
      options?: Parameters<typeof client.hub.payslips.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHubPayslipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.hub.payslips.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.hub.payslips.post>[0]
        options?: Parameters<typeof client.hub.payslips.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.hub.payslips.post>[0]
            options?: Parameters<typeof client.hub.payslips.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.hub.payslips.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostHubSpacesSpaceIdDocumentsKey() {
  return ['hub', '/hub/spaces/{spaceId}/documents', 'POST'] as const
}

export function usePostHubSpacesSpaceIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['documents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hub.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hub.spaces>['documents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.hub.spaces>['documents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHubSpacesSpaceIdDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hub.spaces>['documents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.hub.spaces>['documents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.hub.spaces>['documents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.hub.spaces>['documents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hub
          .spaces(params)
          .documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHubSpacesSpaceIdMenusKey(params: Parameters<typeof client.hub.spaces>[0]) {
  return ['hub', '/hub/spaces/{spaceId}/menus', params] as const
}

export function useGetHubSpacesSpaceIdMenus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hub.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.hub.spaces>['menus']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHubSpacesSpaceIdMenusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub.spaces(params).menus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHubSpacesSpaceIdMenus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hub.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.hub.spaces>['menus']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHubSpacesSpaceIdMenusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hub.spaces(params).menus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostHubSpacesSpaceIdPayslipsKey() {
  return ['hub', '/hub/spaces/{spaceId}/payslips', 'POST'] as const
}

export function usePostHubSpacesSpaceIdPayslips<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['payslips']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hub.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['payslips']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hub.spaces>['payslips']['post']>[0]
        options?: Parameters<ReturnType<typeof client.hub.spaces>['payslips']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHubSpacesSpaceIdPayslipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['payslips']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.hub.spaces>['payslips']['post']>[0]
        options?: Parameters<ReturnType<typeof client.hub.spaces>['payslips']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.hub.spaces>['payslips']['post']>[0]
            options?: Parameters<ReturnType<typeof client.hub.spaces>['payslips']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.hub.spaces(params).payslips.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMenusKey() {
  return ['menus', '/menus'] as const
}

export function useGetMenus<
  TError = Exclude<Awaited<ReturnType<typeof client.menus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.menus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.menus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetMenusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.menus.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.menus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMenus<
  TError = Exclude<Awaited<ReturnType<typeof client.menus.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.menus.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.menus.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetMenusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.menus.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.menus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMenusMenuIdDocumentsKey() {
  return ['menus', '/menus/{menuId}/documents', 'POST'] as const
}

export function usePostMenusMenuIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.menus>['documents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.menus>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.menus>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.menus>['documents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.menus>['documents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMenusMenuIdDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.menus>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.menus>['documents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.menus>['documents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.menus>['documents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.menus>['documents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.menus(params).documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProfileKey(options?: Parameters<typeof client.profile.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['profile', '/profile', keyArgs] as const
}

export function useGetProfile<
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
        ? getGetProfileKey(clientOptions)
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

export function useImmutableGetProfile<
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
        ? getGetProfileKey(clientOptions)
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

export function getPostProfileKey() {
  return ['profile', '/profile', 'POST'] as const
}

export function usePostProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.profile.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.profile.post>[0]
      options?: Parameters<typeof client.profile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.profile.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.profile.post>[0]
        options?: Parameters<typeof client.profile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.profile.post>[0]
            options?: Parameters<typeof client.profile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.profile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchProfileKey() {
  return ['profile', '/profile', 'PATCH'] as const
}

export function usePatchProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.profile.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.profile.patch>[0]
      options?: Parameters<typeof client.profile.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.profile.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.profile.patch>[0]
        options?: Parameters<typeof client.profile.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.profile.patch>[0]
            options?: Parameters<typeof client.profile.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.profile.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchProfileEmailKey() {
  return ['profile', '/profile/email', 'PATCH'] as const
}

export function usePatchProfileEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.email.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.profile.email.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.profile.email.patch>[0]
      options?: Parameters<typeof client.profile.email.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProfileEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.profile.email.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.profile.email.patch>[0]
        options?: Parameters<typeof client.profile.email.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.profile.email.patch>[0]
            options?: Parameters<typeof client.profile.email.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.profile.email.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProfileIdFileKey(
  options?: Parameters<(typeof client.profile)['id-file']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['profile', '/profile/id-file', keyArgs] as const
}

export function useGetProfileIdFile<
  TError = Exclude<Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.profile)['id-file']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfileIdFileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.profile['id-file'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProfileIdFile<
  TError = Exclude<Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.profile)['id-file']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfileIdFileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.profile['id-file'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchProfileMobileKey() {
  return ['profile', '/profile/mobile', 'PATCH'] as const
}

export function usePatchProfileMobile<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.mobile.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.profile.mobile.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.profile.mobile.patch>[0]
      options?: Parameters<typeof client.profile.mobile.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProfileMobileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.profile.mobile.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.profile.mobile.patch>[0]
        options?: Parameters<typeof client.profile.mobile.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.profile.mobile.patch>[0]
            options?: Parameters<typeof client.profile.mobile.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.profile.mobile.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRegistrationKey(options: Parameters<typeof client.registration.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registration', '/registration', keyArgs] as const
}

export function useGetRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.registration.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.registration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistrationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.registration.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.registration.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.registration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistrationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.registration.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRegistrationKey() {
  return ['registration', '/registration', 'POST'] as const
}

export function usePostRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.registration.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.registration.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.registration.post>[0]
      options?: Parameters<typeof client.registration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegistrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.registration.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.registration.post>[0]
        options?: Parameters<typeof client.registration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.registration.post>[0]
            options?: Parameters<typeof client.registration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.registration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSessionKey() {
  return ['session', '/session'] as const
}

export function useGetSession<
  TError = Exclude<Awaited<ReturnType<typeof client.session.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.session.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSessionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSession<
  TError = Exclude<Awaited<ReturnType<typeof client.session.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.session.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSessionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesKey(options?: Parameters<typeof client.spaces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces', keyArgs] as const
}

export function useGetSpaces<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.spaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpaces<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.spaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesKey() {
  return ['spaces', '/spaces', 'POST'] as const
}

export function usePostSpaces<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.spaces.post>[0]
      options?: Parameters<typeof client.spaces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.spaces.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.spaces.post>[0]
        options?: Parameters<typeof client.spaces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.spaces.post>[0]
            options?: Parameters<typeof client.spaces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesAllKey(options?: Parameters<typeof client.spaces.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/all', keyArgs] as const
}

export function useGetSpacesAll<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.spaces.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.spaces.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesAll<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.spaces.all.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.spaces.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.spaces.all.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesIdKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}', params] as const
}

export function useGetSpacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSpacesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSpacesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSpacesIdKey() {
  return ['spaces', '/spaces/{id}', 'DELETE'] as const
}

export function useDeleteSpacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.spaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.spaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesIdKey() {
  return ['spaces', '/spaces/{id}', 'PATCH'] as const
}

export function usePatchSpacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdAccountingYearKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['accounting-year']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/accounting-year', params, keyArgs] as const
}

export function useGetSpacesIdAccountingYear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['accounting-year']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdAccountingYearKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params)['accounting-year'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdAccountingYear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['accounting-year']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdAccountingYearKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params)['accounting-year'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesIdAccountingYearKey() {
  return ['spaces', '/spaces/{id}/accounting-year', 'POST'] as const
}

export function usePostSpacesIdAccountingYear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['accounting-year']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['accounting-year']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdAccountingYearKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['accounting-year']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['accounting-year']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['accounting-year']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['accounting-year']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['accounting-year'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdCollectiveDecisionKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['collective-decision']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/collective-decision', params, keyArgs] as const
}

export function useGetSpacesIdCollectiveDecision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['collective-decision']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdCollectiveDecisionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['collective-decision'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdCollectiveDecision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['collective-decision']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdCollectiveDecisionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['collective-decision'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesIdCollectiveDecisionKey() {
  return ['spaces', '/spaces/{id}/collective-decision', 'POST'] as const
}

export function usePostSpacesIdCollectiveDecision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['collective-decision']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['collective-decision']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdCollectiveDecisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['collective-decision']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['collective-decision']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['collective-decision']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['collective-decision']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['collective-decision'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdCompanyEntitiesKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/company-entities', params, keyArgs] as const
}

export function useGetSpacesIdCompanyEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdCompanyEntitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params)['company-entities'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdCompanyEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdCompanyEntitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params)['company-entities'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesIdCompanyEntitiesKey() {
  return ['spaces', '/spaces/{id}/company-entities', 'POST'] as const
}

export function usePostSpacesIdCompanyEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['company-entities']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdCompanyEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['company-entities']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['company-entities']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['company-entities'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdCompanyEntitiesAllKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/company-entities/all', params, keyArgs] as const
}

export function useGetSpacesIdCompanyEntitiesAll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['company-entities']['all']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdCompanyEntitiesAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['company-entities'].all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdCompanyEntitiesAll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['company-entities']['all']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdCompanyEntitiesAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['company-entities'].all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesIdCompanyEntitiesCompanyIdKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
) {
  return ['spaces', '/spaces/{id}/company-entities/{companyId}', params, params2] as const
}

export function useGetSpacesIdCompanyEntitiesCompanyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdCompanyEntitiesCompanyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['company-entities'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdCompanyEntitiesCompanyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdCompanyEntitiesCompanyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['company-entities'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSpacesIdCompanyEntitiesCompanyIdKey() {
  return ['spaces', '/spaces/{id}/company-entities/{companyId}', 'PATCH'] as const
}

export function usePatchSpacesIdCompanyEntitiesCompanyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesIdCompanyEntitiesCompanyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']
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
              ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['company-entities'](params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdCompanyEntitiesPersonIdDetailsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
) {
  return ['spaces', '/spaces/{id}/company-entities/{personId}/details', params, params2] as const
}

export function useGetSpacesIdCompanyEntitiesPersonIdDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdCompanyEntitiesPersonIdDetailsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['company-entities'](params2)
          .details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdCompanyEntitiesPersonIdDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdCompanyEntitiesPersonIdDetailsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['company-entities'](params2)
          .details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesIdCompanyEntitiesPersonIdDetailsKey() {
  return ['spaces', '/spaces/{id}/company-entities/{personId}/details', 'POST'] as const
}

export function usePostSpacesIdCompanyEntitiesPersonIdDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdCompanyEntitiesPersonIdDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['company-entities'](params2)
          .details.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesIdCompanyEntitiesPersonIdDetailsDesignationKey() {
  return [
    'spaces',
    '/spaces/{id}/company-entities/{personId}/details/{designation}',
    'DELETE',
  ] as const
}

export function useDeleteSpacesIdCompanyEntitiesPersonIdDetailsDesignation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']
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
            ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesIdCompanyEntitiesPersonIdDetailsDesignationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']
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
            ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']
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
                ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['company-entities'](params2)
          .details(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSpacesIdDocumentsDownloadKey() {
  return ['spaces', '/spaces/{id}/documents/download', 'POST'] as const
}

export function usePostSpacesIdDocumentsDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['download']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['download']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['documents']['download']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['documents']['download']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdDocumentsDownloadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['download']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['documents']['download']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['documents']['download']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['documents']['download']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.spaces>['documents']['download']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .documents.download.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdFoldersFolderIdPersonsMemberIdKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
) {
  return [
    'spaces',
    '/spaces/{id}/folders/{folderId}/persons/{memberId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetSpacesIdFoldersFolderIdPersonsMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdFoldersFolderIdPersonsMemberIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .persons(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdFoldersFolderIdPersonsMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdFoldersFolderIdPersonsMemberIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .persons(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSpacesIdFoldersFolderIdPersonsMemberIdKey() {
  return ['spaces', '/spaces/{id}/folders/{folderId}/persons/{memberId}', 'PATCH'] as const
}

export function usePatchSpacesIdFoldersFolderIdPersonsMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesIdFoldersFolderIdPersonsMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .persons(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccessKey() {
  return [
    'spaces',
    '/spaces/{id}/folders/{folderId}/persons/{memberId}/activeaccess',
    'PATCH',
  ] as const
}

export function usePatchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
        >['activeaccess']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
            >['activeaccess']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
          >['activeaccess']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
          >['activeaccess']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
            >['activeaccess']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
          >['activeaccess']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
          >['activeaccess']['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
              >['activeaccess']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
              >['activeaccess']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .persons(params3)
          .activeaccess.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccessKey() {
  return [
    'spaces',
    '/spaces/{id}/folders/{folderId}/persons/{memberId}/unactiveaccess',
    'PATCH',
  ] as const
}

export function usePatchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
        >['unactiveaccess']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
            >['unactiveaccess']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
          >['unactiveaccess']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
          >['unactiveaccess']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
            >['unactiveaccess']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
          >['unactiveaccess']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
          >['unactiveaccess']['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
              >['unactiveaccess']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
              >['unactiveaccess']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .persons(params3)
          .unactiveaccess.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpaceKey() {
  return [
    'spaces',
    '/spaces/{id}/folders/{folderId}/persons/{personId}/guest-in-space',
    'POST',
  ] as const
}

export function usePostSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
        >['guest-in-space']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
            >['guest-in-space']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
          >['guest-in-space']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
          >['guest-in-space']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
            >['guest-in-space']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
          >['guest-in-space']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
          >['guest-in-space']['post']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
              >['guest-in-space']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
              >['guest-in-space']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .persons(params3)
          ['guest-in-space'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdGroupsKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/groups', params, keyArgs] as const
}

export function useGetSpacesIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesIdGroupsKey() {
  return ['spaces', '/spaces/{id}/groups', 'POST'] as const
}

export function usePostSpacesIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['groups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['groups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdGroupsAllKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['groups']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/groups/all', params, keyArgs] as const
}

export function useGetSpacesIdGroupsAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['groups']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdGroupsAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).groups.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdGroupsAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['groups']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdGroupsAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).groups.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesIdGroupsGroupIdKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['groups']>[0],
) {
  return ['spaces', '/spaces/{id}/groups/{groupId}', params, params2] as const
}

export function useGetSpacesIdGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdGroupsGroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).groups(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdGroupsGroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).groups(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSpacesIdGroupsGroupIdKey() {
  return ['spaces', '/spaces/{id}/groups/{groupId}', 'PATCH'] as const
}

export function usePatchSpacesIdGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesIdGroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .groups(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesIdGroupsGroupIdFoldersFolderIdKey() {
  return ['spaces', '/spaces/{id}/groups/{groupId}/folders/{folderId}', 'DELETE'] as const
}

export function useDeleteSpacesIdGroupsGroupIdFoldersFolderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesIdGroupsGroupIdFoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['delete']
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
                ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .groups(params2)
          .folders(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesIdGroupsGroupIdFoldersFolderIdKey() {
  return ['spaces', '/spaces/{id}/groups/{groupId}/folders/{folderId}', 'PATCH'] as const
}

export function usePatchSpacesIdGroupsGroupIdFoldersFolderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesIdGroupsGroupIdFoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['patch']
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
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .groups(params2)
          .folders(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesIdGroupsGroupIdPersonsMemberIdKey() {
  return ['spaces', '/spaces/{id}/groups/{groupId}/persons/{memberId}', 'DELETE'] as const
}

export function useDeleteSpacesIdGroupsGroupIdPersonsMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesIdGroupsGroupIdPersonsMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['delete']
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
                ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .groups(params2)
          .persons(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesIdGroupsGroupIdPersonsMemberIdKey() {
  return ['spaces', '/spaces/{id}/groups/{groupId}/persons/{memberId}', 'PATCH'] as const
}

export function usePatchSpacesIdGroupsGroupIdPersonsMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesIdGroupsGroupIdPersonsMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['patch']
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
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .groups(params2)
          .persons(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdLegalKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}/legal', params] as const
}

export function useGetSpacesIdLegal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['legal']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdLegalKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).legal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdLegal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['legal']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdLegalKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).legal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSpacesIdLegalKey() {
  return ['spaces', '/spaces/{id}/legal', 'PATCH'] as const
}

export function usePatchSpacesIdLegal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['legal']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['legal']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesIdLegalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['legal']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['legal']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['legal']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['legal']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).legal.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdLogoKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}/logo', params] as const
}

export function useGetSpacesIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['logo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSpacesIdLogoKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).logo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['logo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSpacesIdLogoKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).logo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesIdPersonsKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['persons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/persons', params, keyArgs] as const
}

export function useGetSpacesIdPersons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['persons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPersonsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).persons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdPersons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['persons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPersonsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).persons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesIdPersonsKey() {
  return ['spaces', '/spaces/{id}/persons', 'POST'] as const
}

export function usePostSpacesIdPersons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['persons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['persons']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdPersonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['persons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['persons']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['persons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['persons']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).persons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdPersonsAllKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['persons']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/persons/all', params, keyArgs] as const
}

export function useGetSpacesIdPersonsAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['persons']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPersonsAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).persons.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdPersonsAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['persons']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPersonsAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).persons.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSpacesIdPersonsMemberIdPlayerKey() {
  return ['spaces', '/spaces/{id}/persons/{memberId}/player', 'PATCH'] as const
}

export function usePatchSpacesIdPersonsMemberIdPlayer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesIdPersonsMemberIdPlayerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']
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
              ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .player.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdPersonsPersonIdKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{id}/persons/{personId}', params, params2] as const
}

export function useGetSpacesIdPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPersonsPersonIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).persons(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPersonsPersonIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).persons(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSpacesIdPersonsPersonIdKey() {
  return ['spaces', '/spaces/{id}/persons/{personId}', 'DELETE'] as const
}

export function useDeleteSpacesIdPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesIdPersonsPersonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesIdPersonsPersonIdKey() {
  return ['spaces', '/spaces/{id}/persons/{personId}', 'PATCH'] as const
}

export function usePatchSpacesIdPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesIdPersonsPersonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdPersonsPersonIdDetailsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{id}/persons/{personId}/details', params, params2] as const
}

export function useGetSpacesIdPersonsPersonIdDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPersonsPersonIdDetailsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdPersonsPersonIdDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPersonsPersonIdDetailsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesIdPersonsPersonIdDetailsKey() {
  return ['spaces', '/spaces/{id}/persons/{personId}/details', 'POST'] as const
}

export function usePostSpacesIdPersonsPersonIdDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdPersonsPersonIdDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .details.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesIdPersonsPersonIdDetailsDesignationKey() {
  return ['spaces', '/spaces/{id}/persons/{personId}/details/{designation}', 'DELETE'] as const
}

export function useDeleteSpacesIdPersonsPersonIdDetailsDesignation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesIdPersonsPersonIdDetailsDesignationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>['delete']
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
                ReturnType<ReturnType<typeof client.spaces>['persons']>['details']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['details']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .details(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdPersonsPersonIdFoldersKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/persons/{personId}/folders', params, params2, keyArgs] as const
}

export function useGetSpacesIdPersonsPersonIdFolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPersonsPersonIdFoldersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdPersonsPersonIdFolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPersonsPersonIdFoldersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesIdPersonsPersonIdGroupsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{id}/persons/{personId}/groups', params, params2] as const
}

export function useGetSpacesIdPersonsPersonIdGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPersonsPersonIdGroupsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdPersonsPersonIdGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPersonsPersonIdGroupsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesIdPersonsPersonIdPortfoliosKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{id}/persons/{personId}/portfolios', params, params2] as const
}

export function useGetSpacesIdPersonsPersonIdPortfolios<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPersonsPersonIdPortfoliosKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .portfolios.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdPersonsPersonIdPortfolios<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdPersonsPersonIdPortfoliosKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .portfolios.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesIdPersonsPersonIdPortfoliosKey() {
  return ['spaces', '/spaces/{id}/persons/{personId}/portfolios', 'POST'] as const
}

export function usePostSpacesIdPersonsPersonIdPortfolios<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdPersonsPersonIdPortfoliosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .portfolios.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesIdPortfoliosPortfolioIdPersonsMemberIdKey() {
  return ['spaces', '/spaces/{id}/portfolios/{portfolioId}/persons/{memberId}', 'PATCH'] as const
}

export function usePatchSpacesIdPortfoliosPortfolioIdPersonsMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['portfolios']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesIdPortfoliosPortfolioIdPersonsMemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']>['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .portfolios(params2)
          .persons(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdProfessionalVehiclesKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/professional-vehicles', params, keyArgs] as const
}

export function useGetSpacesIdProfessionalVehicles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdProfessionalVehiclesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['professional-vehicles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdProfessionalVehicles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdProfessionalVehiclesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['professional-vehicles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesIdProfessionalVehiclesKey() {
  return ['spaces', '/spaces/{id}/professional-vehicles', 'POST'] as const
}

export function usePostSpacesIdProfessionalVehicles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdProfessionalVehiclesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.spaces>['professional-vehicles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['professional-vehicles'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdSettingsNf203LogsKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}/settings/nf203/logs', params] as const
}

export function useGetSpacesIdSettingsNf203Logs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdSettingsNf203LogsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).settings.nf203.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdSettingsNf203Logs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdSettingsNf203LogsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).settings.nf203.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesIdSettingsNf203LogsKey() {
  return ['spaces', '/spaces/{id}/settings/nf203/logs', 'POST'] as const
}

export function usePostSpacesIdSettingsNf203Logs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdSettingsNf203LogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']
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
              ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .settings.nf203.logs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdStatusKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}/status', params] as const
}

export function useGetSpacesIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesIdStatusKey() {
  return ['spaces', '/spaces/{id}/status', 'POST'] as const
}

export function usePostSpacesIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['status']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['status']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['status']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['status']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['status']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['status']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesIdStatusCodeKey() {
  return ['spaces', '/spaces/{id}/status/{code}', 'DELETE'] as const
}

export function useDeleteSpacesIdStatusCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['status']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesIdStatusCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['status']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .status(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdTaxContractsKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}/tax-contracts', params] as const
}

export function useGetSpacesIdTaxContracts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdTaxContractsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params)['tax-contracts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdTaxContracts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdTaxContractsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params)['tax-contracts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesIdTaxContractsKey() {
  return ['spaces', '/spaces/{id}/tax-contracts', 'POST'] as const
}

export function usePostSpacesIdTaxContracts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdTaxContractsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['tax-contracts'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesIdTriggersKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}/triggers', params] as const
}

export function useGetSpacesIdTriggers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['triggers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdTriggersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).triggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesIdTriggers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['triggers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesIdTriggersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).triggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesIdTriggersNameKey() {
  return ['spaces', '/spaces/{id}/triggers/{name}', 'POST'] as const
}

export function usePostSpacesIdTriggersName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['triggers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesIdTriggersNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .triggers(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesIdTriggersNameKey() {
  return ['spaces', '/spaces/{id}/triggers/{name}', 'DELETE'] as const
}

export function useDeleteSpacesIdTriggersName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['triggers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesIdTriggersNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .triggers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdCommonFoldersIdKey() {
  return ['spaces', '/spaces/{spaceId}/common-folders/{id}', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdCommonFoldersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['common-folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdCommonFoldersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']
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
              ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['common-folders'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdCommonFoldersIdKey() {
  return ['spaces', '/spaces/{spaceId}/common-folders/{id}', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdCommonFoldersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['common-folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdCommonFoldersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']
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
              ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['common-folders'](params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdCompanyEntitiesIdFollowUpsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/company-entities/{id}/follow-ups', params, params2] as const
}

export function useGetSpacesSpaceIdCompanyEntitiesIdFollowUps<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['company-entities']>['follow-ups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['company-entities']>['follow-ups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['company-entities']>['follow-ups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdCompanyEntitiesIdFollowUpsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['company-entities']>['follow-ups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['company-entities'](params2)
          ['follow-ups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdCompanyEntitiesIdFollowUps<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['company-entities']>['follow-ups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['company-entities']>['follow-ups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['company-entities']>['follow-ups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdCompanyEntitiesIdFollowUpsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['company-entities']>['follow-ups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['company-entities'](params2)
          ['follow-ups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdCustomersKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['customers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/customers', params, keyArgs] as const
}

export function useGetSpacesSpaceIdCustomers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['customers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdCustomersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdCustomers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['customers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdCustomersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdCustomersAllKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['customers']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/customers/all', params, keyArgs] as const
}

export function useGetSpacesSpaceIdCustomersAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['customers']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdCustomersAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).customers.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdCustomersAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['customers']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdCustomersAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).customers.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdDocumentsKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/documents', params, keyArgs] as const
}

export function useGetSpacesSpaceIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['documents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['documents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdDocumentsDocumentIdKey() {
  return ['spaces', '/spaces/{spaceId}/documents/{documentId}', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdDocumentsDocumentIdExtendKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/documents/{documentId}/extend', params, params2] as const
}

export function useGetSpacesSpaceIdDocumentsDocumentIdExtend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsDocumentIdExtendKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .extend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdDocumentsDocumentIdExtend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsDocumentIdExtendKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .extend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdDocumentsDocumentIdExtendKey() {
  return ['spaces', '/spaces/{spaceId}/documents/{documentId}/extend', 'POST'] as const
}

export function usePostSpacesSpaceIdDocumentsDocumentIdExtend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdDocumentsDocumentIdExtendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .extend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdDocumentsDocumentIdFoldersKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/documents/{documentId}/folders', params, params2] as const
}

export function useGetSpacesSpaceIdDocumentsDocumentIdFolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsDocumentIdFoldersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdDocumentsDocumentIdFolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsDocumentIdFoldersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdDocumentsDocumentIdMailingKey() {
  return ['spaces', '/spaces/{spaceId}/documents/{documentId}/mailing', 'POST'] as const
}

export function usePostSpacesSpaceIdDocumentsDocumentIdMailing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdDocumentsDocumentIdMailingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .mailing.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdDocumentsDocumentIdMailingpriceKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
) {
  return [
    'spaces',
    '/spaces/{spaceId}/documents/{documentId}/mailingprice',
    params,
    params2,
  ] as const
}

export function useGetSpacesSpaceIdDocumentsDocumentIdMailingprice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsDocumentIdMailingpriceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .mailingprice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdDocumentsDocumentIdMailingprice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsDocumentIdMailingpriceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .mailingprice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdDocumentsDocumentIdVersionsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/documents/{documentId}/versions', params, params2] as const
}

export function useGetSpacesSpaceIdDocumentsDocumentIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsDocumentIdVersionsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdDocumentsDocumentIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsDocumentIdVersionsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdDocumentsDocumentIdVersionsKey() {
  return ['spaces', '/spaces/{spaceId}/documents/{documentId}/versions', 'POST'] as const
}

export function usePostSpacesSpaceIdDocumentsDocumentIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdDocumentsDocumentIdVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdDocumentsDocumentIdVersionsCurrentKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
) {
  return [
    'spaces',
    '/spaces/{spaceId}/documents/{documentId}/versions/current',
    params,
    params2,
  ] as const
}

export function useGetSpacesSpaceIdDocumentsDocumentIdVersionsCurrent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['current']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['current']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['current']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsDocumentIdVersionsCurrentKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['current']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .versions.current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdDocumentsDocumentIdVersionsCurrent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['current']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['current']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['current']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsDocumentIdVersionsCurrentKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['current']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .versions.current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdDocumentsIdAccessKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/documents/{id}/access', params, params2] as const
}

export function useGetSpacesSpaceIdDocumentsIdAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsIdAccessKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .access.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdDocumentsIdAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsIdAccessKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .access.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdDocumentsIdAccountingKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/documents/{id}/accounting', params, params2] as const
}

export function useGetSpacesSpaceIdDocumentsIdAccounting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsIdAccountingKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .accounting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdDocumentsIdAccounting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsIdAccountingKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .accounting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdDocumentsIdDownloadKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/documents/{id}/download', params, params2] as const
}

export function useGetSpacesSpaceIdDocumentsIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsIdDownloadKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdDocumentsIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdDocumentsIdDownloadKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .documents(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdEmployeesKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['employees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/employees', params, keyArgs] as const
}

export function useGetSpacesSpaceIdEmployees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['employees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdEmployeesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdEmployees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['employees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdEmployeesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdEmployeesAllKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['employees']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/employees/all', params, keyArgs] as const
}

export function useGetSpacesSpaceIdEmployeesAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['employees']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdEmployeesAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).employees.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdEmployeesAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['employees']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdEmployeesAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).employees.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdEmployersKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['employers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/employers', params, keyArgs] as const
}

export function useGetSpacesSpaceIdEmployers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['employers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdEmployersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).employers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdEmployers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['employers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdEmployersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).employers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdEmployersAllKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['employers']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/employers/all', params, keyArgs] as const
}

export function useGetSpacesSpaceIdEmployersAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['employers']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdEmployersAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).employers.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdEmployersAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['employers']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdEmployersAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).employers.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdExtendKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{spaceId}/extend', params] as const
}

export function useGetSpacesSpaceIdExtend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['extend']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdExtendKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).extend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdExtend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['extend']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdExtendKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).extend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdExtendKey() {
  return ['spaces', '/spaces/{spaceId}/extend', 'POST'] as const
}

export function usePostSpacesSpaceIdExtend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['extend']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['extend']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdExtendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.spaces>['extend']['post']>[0]
        options?: Parameters<ReturnType<typeof client.spaces>['extend']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.spaces>['extend']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['extend']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.spaces(params).extend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders', params, keyArgs] as const
}

export function useGetSpacesSpaceIdFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['folders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['folders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersAllKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['folders']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/all', params, keyArgs] as const
}

export function useGetSpacesSpaceIdFoldersAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['folders']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).folders.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['folders']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).folders.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/bank-statements/{documentId}',
    'DELETE',
  ] as const
}

export function useDeleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['bank-statements'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/bank-statements/{documentId}',
    'PATCH',
  ] as const
}

export function usePatchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
          >['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['bank-statements'](params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/contractual-documents/{documentId}',
    'DELETE',
  ] as const
}

export function useDeleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['contractual-documents'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/contractual-documents/{documentId}',
    'PATCH',
  ] as const
}

export function usePatchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
          >['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['contractual-documents'](params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/corporate-tax-declarations/{documentId}',
    'DELETE',
  ] as const
}

export function useDeleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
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
                  ReturnType<typeof client.spaces>['folders']
                >['corporate-tax-declarations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['corporate-tax-declarations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['corporate-tax-declarations'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/corporate-tax-declarations/{documentId}',
    'PATCH',
  ] as const
}

export function usePatchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
          >['patch']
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
                  ReturnType<typeof client.spaces>['folders']
                >['corporate-tax-declarations']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['corporate-tax-declarations']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['corporate-tax-declarations'](params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/expense-proofs/{documentId}',
    'DELETE',
  ] as const
}

export function useDeleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['expense-proofs'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/expense-proofs/{documentId}',
    'PATCH',
  ] as const
}

export function usePatchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
          >['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['expense-proofs'](params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/expense-reports/{documentId}',
    'DELETE',
  ] as const
}

export function useDeleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['expense-reports'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/expense-reports/{documentId}',
    'PATCH',
  ] as const
}

export function usePatchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
          >['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['expense-reports'](params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{folderId}/invoices/{documentId}', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['delete']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .invoices(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{folderId}/invoices/{documentId}', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersFolderIdInvoicesDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .invoices(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
  >[0],
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/nominative-social-declarations/{documentId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.spaces>['folders']
              >['nominative-social-declarations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.spaces>['folders']
              >['nominative-social-declarations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['nominative-social-declarations'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.spaces>['folders']
              >['nominative-social-declarations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.spaces>['folders']
              >['nominative-social-declarations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['nominative-social-declarations'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/other-taxes/{documentId}',
    'DELETE',
  ] as const
}

export function useDeleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['other-taxes'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/other-taxes/{documentId}',
    'PATCH',
  ] as const
}

export function usePatchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
          >['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['other-taxes'](params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{folderId}/payrolls/{documentId}', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['delete']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .payrolls(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{folderId}/payrolls/{documentId}', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersFolderIdPayrollsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .payrolls(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefreshKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/payrolls/{documentId}/refresh',
    'POST',
  ] as const
}

export function usePostSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefresh<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
        >['refresh']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
            >['refresh']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
          >['refresh']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
          >['refresh']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
            >['refresh']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
          >['refresh']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
          >['refresh']['post']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
              >['refresh']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
              >['refresh']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .payrolls(params3)
          .refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{folderId}/payslips/{documentId}', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['delete']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .payslips(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{folderId}/payslips/{documentId}', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersFolderIdPayslipsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .payslips(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/social-contracts/{documentId}',
    'DELETE',
  ] as const
}

export function useDeleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['social-contracts'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/social-contracts/{documentId}',
    'PATCH',
  ] as const
}

export function usePatchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
          >['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['social-contracts'](params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/social-declarations/{documentId}',
    'DELETE',
  ] as const
}

export function useDeleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['social-declarations'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/social-declarations/{documentId}',
    'PATCH',
  ] as const
}

export function usePatchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
          >['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['social-declarations'](params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/vat-declarations/{documentId}',
    'DELETE',
  ] as const
}

export function useDeleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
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
            ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['vat-declarations'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/vat-declarations/{documentId}',
    'PATCH',
  ] as const
}

export function usePatchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
          >['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['vat-declarations'](params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}', params, params2] as const
}

export function useGetSpacesSpaceIdFoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).folders(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).folders(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersIdAccountingYearKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/accounting-year', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersIdAccountingYear<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersIdAccountingYearKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['accounting-year'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdAccountingYearKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/accounting-year', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersIdAccountingYear<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdAccountingYearKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['accounting-year'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdAccountingsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/{id}/accountings', params, params2, keyArgs] as const
}

export function useGetSpacesSpaceIdFoldersIdAccountings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdAccountingsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .accountings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdAccountings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdAccountingsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .accountings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdAccountingsJournalKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/accountings-journal',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdAccountingsJournal<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdAccountingsJournalKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['accountings-journal'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdAccountingsJournal<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdAccountingsJournalKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['accountings-journal'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdBankKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/bank', params, params2] as const
}

export function useGetSpacesSpaceIdFoldersIdBank<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdBankKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).folders(params2).bank.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdBank<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdBankKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).folders(params2).bank.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersIdBankKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/bank', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersIdBank<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersIdBankKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .bank.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdBankKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/bank', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersIdBank<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdBankKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .bank.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdBankStatementsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/bank-statements',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdBankStatements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdBankStatementsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['bank-statements'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdBankStatements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdBankStatementsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['bank-statements'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdBankStatementsKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/bank-statements', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdBankStatements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdBankStatementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['bank-statements'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdCollectiveDecisionKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/collective-decision', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersIdCollectiveDecision<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['collective-decision']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['collective-decision']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['collective-decision']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['collective-decision']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdCollectiveDecisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['collective-decision']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['collective-decision']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['collective-decision']['patch']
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
                ReturnType<typeof client.spaces>['folders']
              >['collective-decision']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.spaces>['folders']
              >['collective-decision']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['collective-decision'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdCommonFoldersKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/common-folders',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdCommonFolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdCommonFoldersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['common-folders'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdCommonFolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdCommonFoldersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['common-folders'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdCommonFoldersKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/common-folders', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdCommonFolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdCommonFoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['common-folders'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdCommonFoldersAllKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/common-folders/all',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdCommonFoldersAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdCommonFoldersAllKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['common-folders'].all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdCommonFoldersAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdCommonFoldersAllKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['common-folders'].all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdContractingPartnerKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/contracting-partner', params, params2] as const
}

export function useGetSpacesSpaceIdFoldersIdContractingPartner<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdContractingPartnerKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['contracting-partner'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdContractingPartner<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdContractingPartnerKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['contracting-partner'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdContractingPartnerSpaceKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/contracting-partner/space',
    params,
    params2,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdContractingPartnerSpace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.spaces>['folders']
        >['contracting-partner']['space']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['contracting-partner']['space']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['space']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdContractingPartnerSpaceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['contracting-partner']['space']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['contracting-partner'].space.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdContractingPartnerSpace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.spaces>['folders']
        >['contracting-partner']['space']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['contracting-partner']['space']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['space']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdContractingPartnerSpaceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['contracting-partner']['space']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['contracting-partner'].space.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdContractualDocumentsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/contractual-documents',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdContractualDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdContractualDocumentsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['contractual-documents'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdContractualDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdContractualDocumentsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['contractual-documents'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdContractualDocumentsKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/contractual-documents', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdContractualDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdContractualDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['post']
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
                ReturnType<typeof client.spaces>['folders']
              >['contractual-documents']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.spaces>['folders']
              >['contractual-documents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['contractual-documents'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdContractualRelationshipKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/contractual-relationship',
    params,
    params2,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdContractualRelationship<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-relationship']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['contractual-relationship']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-relationship']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdContractualRelationshipKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['contractual-relationship']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['contractual-relationship'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdContractualRelationship<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-relationship']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['contractual-relationship']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-relationship']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdContractualRelationshipKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['contractual-relationship']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['contractual-relationship'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdCoporateTaxDeclarationsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/coporate-tax-declarations',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdCoporateTaxDeclarations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['coporate-tax-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdCoporateTaxDeclarationsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['coporate-tax-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['coporate-tax-declarations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdCoporateTaxDeclarations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['coporate-tax-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdCoporateTaxDeclarationsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['coporate-tax-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['coporate-tax-declarations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdCoporateTaxDeclarationsKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/coporate-tax-declarations', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdCoporateTaxDeclarations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['coporate-tax-declarations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.spaces>['folders']
          >['coporate-tax-declarations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.spaces>['folders']
          >['coporate-tax-declarations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdCoporateTaxDeclarationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['coporate-tax-declarations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.spaces>['folders']
          >['coporate-tax-declarations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.spaces>['folders']
          >['coporate-tax-declarations']['post']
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
                ReturnType<typeof client.spaces>['folders']
              >['coporate-tax-declarations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.spaces>['folders']
              >['coporate-tax-declarations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['coporate-tax-declarations'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdCustomerKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/customer', params, params2] as const
}

export function useGetSpacesSpaceIdFoldersIdCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdCustomerKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .customer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdCustomerKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .customer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersIdCustomerKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/customer', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersIdCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersIdCustomerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .customer.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdCustomerKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/customer', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersIdCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdCustomerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .customer.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdDeliveriesJournalKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/deliveries-journal',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdDeliveriesJournal<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdDeliveriesJournalKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['deliveries-journal'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdDeliveriesJournal<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdDeliveriesJournalKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['deliveries-journal'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdDocumentsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/{id}/documents', params, params2, keyArgs] as const
}

export function useGetSpacesSpaceIdFoldersIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdDocumentsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdDocumentsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdDocumentsKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/documents', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetachKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/documents/{documentId}/detach',
    'PATCH',
  ] as const
}

export function usePatchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetach<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']
        >['detach']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']
            >['detach']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']
          >['detach']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']
          >['detach']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetachKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']
            >['detach']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']
          >['detach']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']
          >['detach']['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']
              >['detach']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']
              >['detach']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .documents(params3)
          .detach.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdEmployeeKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/employee', params, params2] as const
}

export function useGetSpacesSpaceIdFoldersIdEmployee<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdEmployeeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .employee.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdEmployee<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdEmployeeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .employee.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersIdEmployeeKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/employee', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersIdEmployee<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersIdEmployeeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .employee.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdEmployeeKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/employee', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersIdEmployee<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdEmployeeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .employee.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdExpenseProofsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/expense-proofs',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdExpenseProofs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdExpenseProofsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['expense-proofs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdExpenseProofs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdExpenseProofsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['expense-proofs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdExpenseProofsKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/expense-proofs', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdExpenseProofs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdExpenseProofsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['expense-proofs'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdExpenseReportsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/expense-reports',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdExpenseReports<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdExpenseReportsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['expense-reports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdExpenseReports<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdExpenseReportsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['expense-reports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdExpenseReportsKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/expense-reports', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdExpenseReports<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdExpenseReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['expense-reports'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
    >['expense-proofs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/expense-reports/{expenseReportId}/expense-proofs',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofs<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
        >['expense-proofs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
            >['expense-proofs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
      >['expense-proofs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
            >['expense-proofs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['expense-reports'](params3)
          ['expense-proofs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofs<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
        >['expense-proofs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
            >['expense-proofs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
      >['expense-proofs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
            >['expense-proofs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['expense-reports'](params3)
          ['expense-proofs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdInsuranceKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/insurance', params, params2] as const
}

export function useGetSpacesSpaceIdFoldersIdInsurance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdInsuranceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .insurance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdInsurance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdInsuranceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .insurance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersIdInsuranceKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/insurance', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersIdInsurance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersIdInsuranceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .insurance.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdInsuranceKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/insurance', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersIdInsurance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdInsuranceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .insurance.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdInvoicesKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/{id}/invoices', params, params2, keyArgs] as const
}

export function useGetSpacesSpaceIdFoldersIdInvoices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdInvoicesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdInvoices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdInvoicesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdInvoicesKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/invoices', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdInvoices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .invoices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdLegalEntityKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/legal-entity', params, params2] as const
}

export function useGetSpacesSpaceIdFoldersIdLegalEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdLegalEntityKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['legal-entity'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdLegalEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdLegalEntityKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['legal-entity'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdLoanKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/loan', params, params2] as const
}

export function useGetSpacesSpaceIdFoldersIdLoan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdLoanKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).folders(params2).loan.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdLoan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdLoanKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).folders(params2).loan.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersIdLoanKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/loan', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersIdLoan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersIdLoanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .loan.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdLoanKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/loan', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersIdLoan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdLoanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .loan.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdMessagesKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/{id}/messages', params, params2, keyArgs] as const
}

export function useGetSpacesSpaceIdFoldersIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdMessagesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdMessagesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdMessagesKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/messages', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdMessagesMessageIdKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>[0],
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/messages/{messageId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdMessagesMessageIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .messages(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdMessagesMessageIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .messages(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdMessagesMessageIdKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/messages/{messageId}', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersIdMessagesMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdMessagesMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .messages(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdNominativeSocialDeclarationsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/nominative-social-declarations',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdNominativeSocialDeclarations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.spaces>['folders']
        >['nominative-social-declarations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['nominative-social-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.spaces>['folders']
      >['nominative-social-declarations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdNominativeSocialDeclarationsKey(
            params,
            params2,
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
              ReturnType<typeof client.spaces>['folders']
            >['nominative-social-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['nominative-social-declarations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdNominativeSocialDeclarations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.spaces>['folders']
        >['nominative-social-declarations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['nominative-social-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.spaces>['folders']
      >['nominative-social-declarations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdNominativeSocialDeclarationsKey(
            params,
            params2,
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
              ReturnType<typeof client.spaces>['folders']
            >['nominative-social-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['nominative-social-declarations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdOtherTaxesKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/{id}/other-taxes', params, params2, keyArgs] as const
}

export function useGetSpacesSpaceIdFoldersIdOtherTaxes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdOtherTaxesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['other-taxes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdOtherTaxes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdOtherTaxesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['other-taxes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdOtherTaxesKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/other-taxes', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdOtherTaxes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdOtherTaxesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['other-taxes'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdPasswordsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/passwords', params, params2] as const
}

export function useGetSpacesSpaceIdFoldersIdPasswords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdPasswordsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .passwords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdPasswords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdPasswordsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .passwords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdPasswordsKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/passwords', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdPasswords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdPasswordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .passwords.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdPasswordsPasswordIdKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>[0],
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdPasswordsPasswordId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdPasswordsPasswordIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .passwords(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdPasswordsPasswordId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdPasswordsPasswordIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .passwords(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersIdPasswordsPasswordIdKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersIdPasswordsPasswordId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersIdPasswordsPasswordIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['delete']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .passwords(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdPasswordsPasswordIdKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersIdPasswordsPasswordId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdPasswordsPasswordIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .passwords(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdPayrollsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/{id}/payrolls', params, params2, keyArgs] as const
}

export function useGetSpacesSpaceIdFoldersIdPayrolls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdPayrollsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .payrolls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdPayrolls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdPayrollsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .payrolls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdPayrollsKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/payrolls', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdPayrolls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdPayrollsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .payrolls.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/payrolls/{payrollId}/nominative-social-declaration',
    'POST',
  ] as const
}

export function usePostSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
        >['nominative-social-declaration']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
            >['nominative-social-declaration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
          >['nominative-social-declaration']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
          >['nominative-social-declaration']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
            >['nominative-social-declaration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
          >['nominative-social-declaration']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
          >['nominative-social-declaration']['post']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
              >['nominative-social-declaration']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
              >['nominative-social-declaration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .payrolls(params3)
          ['nominative-social-declaration'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/payrolls/{payrollId}/nominative-social-declaration',
    'DELETE',
  ] as const
}

export function useDeleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
        >['nominative-social-declaration']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
            >['nominative-social-declaration']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
          >['nominative-social-declaration']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
          >['nominative-social-declaration']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
            >['nominative-social-declaration']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
          >['nominative-social-declaration']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
          >['nominative-social-declaration']['delete']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
              >['nominative-social-declaration']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
              >['nominative-social-declaration']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .payrolls(params3)
          ['nominative-social-declaration'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdPayslipsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/{id}/payslips', params, params2, keyArgs] as const
}

export function useGetSpacesSpaceIdFoldersIdPayslips<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdPayslipsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .payslips.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdPayslips<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdPayslipsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .payslips.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdPayslipsKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/payslips', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdPayslips<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdPayslipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .payslips.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersIdPortfolioPortfolioIdKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/portfolio/{portfolioId}', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersIdPortfolioPortfolioId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersIdPortfolioPortfolioIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']>['delete']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .portfolio(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersIdProfessionalVehicleKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/professional-vehicle', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersIdProfessionalVehicle<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['professional-vehicle']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersIdProfessionalVehicleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['folders']
            >['professional-vehicle']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['delete']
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
                ReturnType<typeof client.spaces>['folders']
              >['professional-vehicle']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.spaces>['folders']
              >['professional-vehicle']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['professional-vehicle'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdProfessionalVehicleKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/professional-vehicle', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersIdProfessionalVehicle<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdProfessionalVehicleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['patch']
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
                ReturnType<typeof client.spaces>['folders']
              >['professional-vehicle']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.spaces>['folders']
              >['professional-vehicle']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['professional-vehicle'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdProviderKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/provider', params, params2] as const
}

export function useGetSpacesSpaceIdFoldersIdProvider<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdProviderKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .provider.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdProvider<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdProviderKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .provider.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersIdProviderKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/provider', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersIdProvider<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersIdProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .provider.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdProviderKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/provider', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersIdProvider<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .provider.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdRequiredDocumentsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/required-documents', params, params2] as const
}

export function useGetSpacesSpaceIdFoldersIdRequiredDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdRequiredDocumentsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['required-documents'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdRequiredDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdRequiredDocumentsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['required-documents'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/required-documents/{requireddocumentid}',
    'POST',
  ] as const
}

export function usePostSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
          >['post']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['required-documents'](params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/required-documents/{requireddocumentid}',
    'PATCH',
  ] as const
}

export function usePatchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
          >['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['required-documents'](params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentIdKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/required-documents/{requireddocumentid}/documents/{documentId}',
    'DELETE',
  ] as const
}

export function useDeleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
          >['documents']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
    >['documents']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
              >['documents']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
            >['documents']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
            >['documents']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
              >['documents']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
            >['documents']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
            >['documents']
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
                  ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
                >['documents']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
                >['documents']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['required-documents'](params3)
          .documents(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdSectionsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/sections', params, params2] as const
}

export function useGetSpacesSpaceIdFoldersIdSections<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdSectionsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .sections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdSections<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdSectionsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          .sections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdSocialContractsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/social-contracts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdSocialContracts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdSocialContractsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['social-contracts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdSocialContracts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdSocialContractsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['social-contracts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdSocialContractsKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/social-contracts', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdSocialContracts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdSocialContractsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['social-contracts'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdSocialDeclarationsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/social-declarations',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdSocialDeclarations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdSocialDeclarationsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['social-declarations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdSocialDeclarations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdSocialDeclarationsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['social-declarations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdSocialDeclarationsKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/social-declarations', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdSocialDeclarations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdSocialDeclarationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['social-declarations'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdSocialRegimesKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/social-regimes', params, params2] as const
}

export function useGetSpacesSpaceIdFoldersIdSocialRegimes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdSocialRegimesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['social-regimes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdSocialRegimes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdSocialRegimesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['social-regimes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersIdSocialRegimesKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/social-regimes', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersIdSocialRegimes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersIdSocialRegimesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['social-regimes'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdSocialRegimesKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/social-regimes', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersIdSocialRegimes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdSocialRegimesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['social-regimes'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdSumInvoicesKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/sum-invoices',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdSumInvoices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdSumInvoicesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['sum-invoices'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdSumInvoices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdSumInvoicesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['sum-invoices'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersIdTaxContractKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/tax-contract', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersIdTaxContract<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersIdTaxContractKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['tax-contract'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdFoldersIdTaxContractKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/tax-contract', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdFoldersIdTaxContract<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdFoldersIdTaxContractKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['tax-contract'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdVatDeclarationsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/vat-declarations',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdVatDeclarations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdVatDeclarationsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['vat-declarations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdVatDeclarations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdVatDeclarationsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['vat-declarations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdVatDeclarationsKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/vat-declarations', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdVatDeclarations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdVatDeclarationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)
          ['vat-declarations'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdFoldersIdDocumentClassKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0],
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/{documentClass}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetSpacesSpaceIdFoldersIdDocumentClass<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdDocumentClassKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdFoldersIdDocumentClass<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdFoldersIdDocumentClassKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdFoldersIdDocumentClassKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/{documentClass}', 'POST'] as const
}

export function usePostSpacesSpaceIdFoldersIdDocumentClass<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdFoldersIdDocumentClassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']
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
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdFoldersIdDocumentClassKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/{documentClass}', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdFoldersIdDocumentClass<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdFoldersIdDocumentClassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']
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
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .folders(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLegalEntitiesIdBanksKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/banks', params, params2] as const
}

export function useGetSpacesSpaceIdLegalEntitiesIdBanks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdBanksKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .banks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLegalEntitiesIdBanks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdBanksKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .banks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdLegalEntitiesIdBanksKey() {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/banks', 'POST'] as const
}

export function usePostSpacesSpaceIdLegalEntitiesIdBanks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdLegalEntitiesIdBanksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .banks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLegalEntitiesIdBanksAllKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/banks/all', params, params2] as const
}

export function useGetSpacesSpaceIdLegalEntitiesIdBanksAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdBanksAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .banks.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLegalEntitiesIdBanksAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdBanksAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .banks.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLegalEntitiesIdContractsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/contracts', params, params2] as const
}

export function useGetSpacesSpaceIdLegalEntitiesIdContracts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdContractsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .contracts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLegalEntitiesIdContracts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdContractsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .contracts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLegalEntitiesIdContractualRelationshipsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/contractual-relationships',
    params,
    params2,
  ] as const
}

export function useGetSpacesSpaceIdLegalEntitiesIdContractualRelationships<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.spaces>['legal-entities']
        >['contractual-relationships']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['contractual-relationships']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.spaces>['legal-entities']
      >['contractual-relationships']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdContractualRelationshipsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['contractual-relationships']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          ['contractual-relationships'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLegalEntitiesIdContractualRelationships<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.spaces>['legal-entities']
        >['contractual-relationships']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['contractual-relationships']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.spaces>['legal-entities']
      >['contractual-relationships']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdContractualRelationshipsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['contractual-relationships']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          ['contractual-relationships'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/contractual-relationships/all',
    params,
    params2,
  ] as const
}

export function useGetSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.spaces>['legal-entities']
        >['contractual-relationships']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['contractual-relationships']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.spaces>['legal-entities']
      >['contractual-relationships']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['contractual-relationships']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          ['contractual-relationships'].all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.spaces>['legal-entities']
        >['contractual-relationships']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['contractual-relationships']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.spaces>['legal-entities']
      >['contractual-relationships']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['contractual-relationships']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          ['contractual-relationships'].all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLegalEntitiesIdCustomersKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/customers', params, params2] as const
}

export function useGetSpacesSpaceIdLegalEntitiesIdCustomers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdCustomersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLegalEntitiesIdCustomers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdCustomersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdLegalEntitiesIdCustomersKey() {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/customers', 'POST'] as const
}

export function usePostSpacesSpaceIdLegalEntitiesIdCustomers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdLegalEntitiesIdCustomersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .customers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLegalEntitiesIdCustomersAllKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/customers/all', params, params2] as const
}

export function useGetSpacesSpaceIdLegalEntitiesIdCustomersAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['customers']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdCustomersAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['customers']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .customers.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLegalEntitiesIdCustomersAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['customers']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdCustomersAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['customers']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .customers.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLegalEntitiesIdInsurancesKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/insurances', params, params2] as const
}

export function useGetSpacesSpaceIdLegalEntitiesIdInsurances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdInsurancesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .insurances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLegalEntitiesIdInsurances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdInsurancesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .insurances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdLegalEntitiesIdInsurancesKey() {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/insurances', 'POST'] as const
}

export function usePostSpacesSpaceIdLegalEntitiesIdInsurances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdLegalEntitiesIdInsurancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .insurances.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLegalEntitiesIdInsurancesAllKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/insurances/all',
    params,
    params2,
  ] as const
}

export function useGetSpacesSpaceIdLegalEntitiesIdInsurancesAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['insurances']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdInsurancesAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['insurances']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .insurances.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLegalEntitiesIdInsurancesAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['insurances']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdInsurancesAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['insurances']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .insurances.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLegalEntitiesIdLoansKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/loans', params, params2] as const
}

export function useGetSpacesSpaceIdLegalEntitiesIdLoans<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdLoansKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .loans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLegalEntitiesIdLoans<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdLoansKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .loans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdLegalEntitiesIdLoansKey() {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/loans', 'POST'] as const
}

export function usePostSpacesSpaceIdLegalEntitiesIdLoans<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdLegalEntitiesIdLoansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .loans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLegalEntitiesIdLoansAllKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/loans/all', params, params2] as const
}

export function useGetSpacesSpaceIdLegalEntitiesIdLoansAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdLoansAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .loans.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLegalEntitiesIdLoansAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdLoansAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .loans.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLegalEntitiesIdProvidersKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/providers', params, params2] as const
}

export function useGetSpacesSpaceIdLegalEntitiesIdProviders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdProvidersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLegalEntitiesIdProviders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdProvidersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdLegalEntitiesIdProvidersKey() {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/providers', 'POST'] as const
}

export function usePostSpacesSpaceIdLegalEntitiesIdProviders<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdLegalEntitiesIdProvidersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .providers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLegalEntitiesIdProvidersAllKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/providers/all', params, params2] as const
}

export function useGetSpacesSpaceIdLegalEntitiesIdProvidersAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['providers']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdProvidersAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['providers']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .providers.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLegalEntitiesIdProvidersAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['providers']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdProvidersAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['providers']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          .providers.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLegalEntitiesIdSocialRegimesKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/social-regimes',
    params,
    params2,
  ] as const
}

export function useGetSpacesSpaceIdLegalEntitiesIdSocialRegimes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdSocialRegimesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          ['social-regimes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLegalEntitiesIdSocialRegimes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdSocialRegimesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          ['social-regimes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdLegalEntitiesIdSocialRegimesKey() {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/social-regimes', 'POST'] as const
}

export function usePostSpacesSpaceIdLegalEntitiesIdSocialRegimes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdLegalEntitiesIdSocialRegimesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['post']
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
                ReturnType<typeof client.spaces>['legal-entities']
              >['social-regimes']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.spaces>['legal-entities']
              >['social-regimes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          ['social-regimes'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLegalEntitiesIdSocialRegimesAllKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/social-regimes/all',
    params,
    params2,
  ] as const
}

export function useGetSpacesSpaceIdLegalEntitiesIdSocialRegimesAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.spaces>['legal-entities']
        >['social-regimes']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['social-regimes']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdSocialRegimesAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['social-regimes']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          ['social-regimes'].all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLegalEntitiesIdSocialRegimesAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.spaces>['legal-entities']
        >['social-regimes']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['social-regimes']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLegalEntitiesIdSocialRegimesAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.spaces>['legal-entities']
            >['social-regimes']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          ['legal-entities'](params2)
          ['social-regimes'].all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLoansKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{spaceId}/loans', params] as const
}

export function useGetSpacesSpaceIdLoans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['loans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLoansKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).loans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLoans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['loans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLoansKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).loans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdLoansAllKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{spaceId}/loans/all', params] as const
}

export function useGetSpacesSpaceIdLoansAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['loans']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLoansAllKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).loans.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdLoansAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['loans']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdLoansAllKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).loans.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdPersonsIdCallForDocumentKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/call-for-document', 'POST'] as const
}

export function usePostSpacesSpaceIdPersonsIdCallForDocument<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdPersonsIdCallForDocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          ['call-for-document'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdPersonsIdCallForDocumentKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/call-for-document', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdPersonsIdCallForDocument<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdPersonsIdCallForDocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['patch']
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
              ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          ['call-for-document'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdPersonsIdEmployeesKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/employees', params, params2] as const
}

export function useGetSpacesSpaceIdPersonsIdEmployees<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdPersonsIdEmployeesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdPersonsIdEmployees<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdPersonsIdEmployeesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdPersonsIdEmployeesKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/employees', 'POST'] as const
}

export function usePostSpacesSpaceIdPersonsIdEmployees<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdPersonsIdEmployeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .employees.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdPersonsIdEmployeesAllKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/employees/all', params, params2] as const
}

export function useGetSpacesSpaceIdPersonsIdEmployeesAll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdPersonsIdEmployeesAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .employees.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdPersonsIdEmployeesAll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdPersonsIdEmployeesAllKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .employees.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdPersonsIdExchangeKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/exchange', params, params2] as const
}

export function useGetSpacesSpaceIdPersonsIdExchange<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdPersonsIdExchangeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .exchange.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdPersonsIdExchange<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdPersonsIdExchangeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .exchange.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdPersonsIdFollowUpsKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/follow-ups', params, params2] as const
}

export function useGetSpacesSpaceIdPersonsIdFollowUps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdPersonsIdFollowUpsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          ['follow-ups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdPersonsIdFollowUps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdPersonsIdFollowUpsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          ['follow-ups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdPersonsIdGuestInSpaceKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/guest-in-space', 'POST'] as const
}

export function usePostSpacesSpaceIdPersonsIdGuestInSpace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdPersonsIdGuestInSpaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          ['guest-in-space'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdPersonsIdGuestInSpaceKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/guest-in-space', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdPersonsIdGuestInSpace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdPersonsIdGuestInSpaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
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
              ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          ['guest-in-space'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdPersonsIdGuestInSpaceKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/guest-in-space', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdPersonsIdGuestInSpace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdPersonsIdGuestInSpaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']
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
              ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          ['guest-in-space'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdPersonsIdInvitationKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/invitation', params, params2] as const
}

export function useGetSpacesSpaceIdPersonsIdInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdPersonsIdInvitationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .invitation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdPersonsIdInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdPersonsIdInvitationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .invitation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpacesSpaceIdPersonsIdInvitationKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/invitation', 'POST'] as const
}

export function usePostSpacesSpaceIdPersonsIdInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdPersonsIdInvitationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']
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
              ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .invitation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpacesSpaceIdPersonsIdInvitationKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/invitation', 'DELETE'] as const
}

export function useDeleteSpacesSpaceIdPersonsIdInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpacesSpaceIdPersonsIdInvitationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']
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
              ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .invitation.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdPersonsIdInvitationKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/invitation', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdPersonsIdInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdPersonsIdInvitationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']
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
              ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .invitation.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSpacesSpaceIdPersonsIdInvitationInvitationIdSendKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/persons/{id}/invitation/{invitationId}/send',
    'POST',
  ] as const
}

export function usePostSpacesSpaceIdPersonsIdInvitationInvitationIdSend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']
        >['send']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']
            >['send']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']
          >['send']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']
          >['send']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpacesSpaceIdPersonsIdInvitationInvitationIdSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']
            >['send']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']
          >['send']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']
          >['send']['post']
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
                ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']
              >['send']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']
              >['send']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .invitation(params3)
          .send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdPersonsMemberIdFoldersIdKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>[0],
) {
  return [
    'spaces',
    '/spaces/{spaceId}/persons/{memberId}/folders/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetSpacesSpaceIdPersonsMemberIdFoldersId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdPersonsMemberIdFoldersIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .folders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdPersonsMemberIdFoldersId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdPersonsMemberIdFoldersIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .folders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSpacesSpaceIdPersonsMemberIdFoldersIdKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{memberId}/folders/{id}', 'PATCH'] as const
}

export function usePatchSpacesSpaceIdPersonsMemberIdFoldersId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSpacesSpaceIdPersonsMemberIdFoldersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['patch']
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
                ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .spaces(params)
          .persons(params2)
          .folders(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSpacesSpaceIdProvidersKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['providers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/providers', params, keyArgs] as const
}

export function useGetSpacesSpaceIdProviders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['providers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdProvidersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdProviders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['providers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdProvidersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdProvidersAllKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['providers']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/providers/all', params, keyArgs] as const
}

export function useGetSpacesSpaceIdProvidersAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['providers']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdProvidersAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).providers.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdProvidersAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['providers']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdProvidersAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).providers.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdSearchKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/search', params, keyArgs] as const
}

export function useGetSpacesSpaceIdSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params).search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdSocialRegimesKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/social-regimes', params, keyArgs] as const
}

export function useGetSpacesSpaceIdSocialRegimes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdSocialRegimesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params)['social-regimes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdSocialRegimes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdSocialRegimesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params)['social-regimes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdSocialRegimesAllKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/social-regimes/all', params, keyArgs] as const
}

export function useGetSpacesSpaceIdSocialRegimesAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdSocialRegimesAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params)['social-regimes'].all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdSocialRegimesAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdSocialRegimesAllKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params)['social-regimes'].all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSpacesSpaceIdSpacesInvoicingsKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/spaces-invoicings', params, keyArgs] as const
}

export function useGetSpacesSpaceIdSpacesInvoicings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdSpacesInvoicingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params)['spaces-invoicings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpacesSpaceIdSpacesInvoicings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSpacesSpaceIdSpacesInvoicingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.spaces(params)['spaces-invoicings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
