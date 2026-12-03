import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getBoxMenusQueryKey() {
  return ['box', '/box/menus'] as const
}

export function getBoxMenusQueryOptions(options?: Parameters<typeof client.box.menus.get>[0]) {
  return {
    queryKey: getBoxMenusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.box.menus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBoxMenus<
  TData = Extract<Awaited<ReturnType<typeof client.box.menus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.box.menus.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.box.menus.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.box.menus.get>>, { error: null }>['data'],
          ReturnType<typeof getBoxMenusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.box.menus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBoxMenusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.box.menus.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBusinessGroupsQueryKey(
  options?: Parameters<(typeof client)['business-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['business-groups', '/business-groups', keyArgs] as const
}

export function getBusinessGroupsQueryOptions(
  options?: Parameters<(typeof client)['business-groups']['get']>[0],
) {
  return {
    queryKey: getBusinessGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['business-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBusinessGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['business-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['business-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['business-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBusinessGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['business-groups'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBusinessGroupsMutationKey() {
  return ['business-groups', '/business-groups', 'POST'] as const
}

export function getPostBusinessGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['business-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['business-groups']['post']>[0]
      options?: Parameters<(typeof client)['business-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusinessGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['business-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBusinessGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['business-groups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['business-groups']['post']>[0]
            options?: Parameters<(typeof client)['business-groups']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBusinessGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBusinessGroupsMutationKey() {
  return ['business-groups', '/business-groups', 'PATCH'] as const
}

export function getPatchBusinessGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-groups']['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['business-groups']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['business-groups']['patch']>[0]
      options?: Parameters<(typeof client)['business-groups']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBusinessGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['business-groups'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBusinessGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-groups']['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['business-groups']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['business-groups']['patch']>[0]
            options?: Parameters<(typeof client)['business-groups']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBusinessGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBusinessGroupsAllQueryKey(
  options?: Parameters<(typeof client)['business-groups']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['business-groups', '/business-groups/all', keyArgs] as const
}

export function getBusinessGroupsAllQueryOptions(
  options?: Parameters<(typeof client)['business-groups']['all']['get']>[0],
) {
  return {
    queryKey: getBusinessGroupsAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['business-groups'].all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBusinessGroupsAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessGroupsAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['business-groups']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBusinessGroupsAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['business-groups'].all.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBusinessGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['business-groups']>[0]>,
) {
  return ['business-groups', '/business-groups/{id}', toValue(params)] as const
}

export function getBusinessGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['business-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['business-groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBusinessGroupsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['business-groups'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBusinessGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['business-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['business-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBusinessGroupsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['business-groups'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBusinessGroupsIdSpacesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['business-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['business-groups']>['spaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['business-groups', '/business-groups/{id}/spaces', toValue(params), keyArgs] as const
}

export function getBusinessGroupsIdSpacesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['business-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['business-groups']>['spaces']['get']>[0],
) {
  return {
    queryKey: computed(() => getBusinessGroupsIdSpacesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['business-groups'](toValue(params)).spaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBusinessGroupsIdSpaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['business-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessGroupsIdSpacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['business-groups']>['spaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBusinessGroupsIdSpacesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['business-groups'](toValue(params)).spaces.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteBusinessGroupsIdSpacesSpaceIdMutationKey() {
  return ['business-groups', '/business-groups/{id}/spaces/{spaceId}', 'DELETE'] as const
}

export function getDeleteBusinessGroupsIdSpacesSpaceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['business-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['business-groups']>['spaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBusinessGroupsIdSpacesSpaceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['business-groups'](toValue(params))
        .spaces(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBusinessGroupsIdSpacesSpaceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['business-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['business-groups']>['spaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBusinessGroupsIdSpacesSpaceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpaceMutationKey() {
  return [
    'business-groups',
    '/business-groups/{id}/spaces/{spaceId}/legal-entities/{personId}/customers/{folderId}/guest-in-space',
    'POST',
  ] as const
}

export function getPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpaceMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['business-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['business-groups']>['spaces']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
      >['customers']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
            >['customers']
          >['guest-in-space']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['business-groups'](toValue(params))
        .spaces(toValue(params2))
        ['legal-entities'](toValue(params3))
        .customers(toValue(params4))
        ['guest-in-space'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['business-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['business-groups']>['spaces']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
      >['customers']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpaceMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpacesMutationKey() {
  return [
    'business-groups',
    '/business-groups/{id}/spaces/{spaceId}/legal-entities/{personId}/customers/{folderId}/spaces',
    'POST',
  ] as const
}

export function getPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpacesMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['business-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['business-groups']>['spaces']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
      >['customers']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
            >['customers']
          >['spaces']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['business-groups'](toValue(params))
        .spaces(toValue(params2))
        ['legal-entities'](toValue(params3))
        .customers(toValue(params4))
        .spaces.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['business-groups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['business-groups']>['spaces']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
      >['customers']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpacesMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHubBusinessGroupsIdMenusQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.hub)['business-groups']>[0]>,
) {
  return ['hub', '/hub/business-groups/{Id}/menus', toValue(params)] as const
}

export function getHubBusinessGroupsIdMenusQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.hub)['business-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>[0],
) {
  return {
    queryKey: computed(() => getHubBusinessGroupsIdMenusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hub['business-groups'](toValue(params)).menus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHubBusinessGroupsIdMenus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.hub)['business-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHubBusinessGroupsIdMenusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHubBusinessGroupsIdMenusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hub['business-groups'](toValue(params)).menus.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostHubDocumentsMutationKey() {
  return ['hub', '/hub/documents', 'POST'] as const
}

export function getPostHubDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hub.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hub.documents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hub.documents.post>[0]
      options?: Parameters<typeof client.hub.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHubDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hub.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHubDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.hub.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.hub.documents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.hub.documents.post>[0]
            options?: Parameters<typeof client.hub.documents.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHubDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHubMenusQueryKey() {
  return ['hub', '/hub/menus'] as const
}

export function getHubMenusQueryOptions(options?: Parameters<typeof client.hub.menus.get>[0]) {
  return {
    queryKey: getHubMenusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hub.menus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHubMenus<
  TData = Extract<Awaited<ReturnType<typeof client.hub.menus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub.menus.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hub.menus.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hub.menus.get>>, { error: null }>['data'],
          ReturnType<typeof getHubMenusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hub.menus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHubMenusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hub.menus.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHubMenusAllQueryKey() {
  return ['hub', '/hub/menus/all'] as const
}

export function getHubMenusAllQueryOptions(
  options?: Parameters<typeof client.hub.menus.all.get>[0],
) {
  return {
    queryKey: getHubMenusAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hub.menus.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHubMenusAll<
  TData = Extract<Awaited<ReturnType<typeof client.hub.menus.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub.menus.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hub.menus.all.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hub.menus.all.get>>, { error: null }>['data'],
          ReturnType<typeof getHubMenusAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hub.menus.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHubMenusAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hub.menus.all.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostHubPayslipsMutationKey() {
  return ['hub', '/hub/payslips', 'POST'] as const
}

export function getPostHubPayslipsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hub.payslips.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hub.payslips.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hub.payslips.post>[0]
      options?: Parameters<typeof client.hub.payslips.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHubPayslipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hub.payslips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHubPayslips<
  TError = Exclude<Awaited<ReturnType<typeof client.hub.payslips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.hub.payslips.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.hub.payslips.post>[0]
            options?: Parameters<typeof client.hub.payslips.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHubPayslipsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostHubSpacesSpaceIdDocumentsMutationKey() {
  return ['hub', '/hub/spaces/{spaceId}/documents', 'POST'] as const
}

export function getPostHubSpacesSpaceIdDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hub.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.hub.spaces>['documents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.hub.spaces>['documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHubSpacesSpaceIdDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hub.spaces(toValue(params)).documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHubSpacesSpaceIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hub.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['documents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.hub.spaces>['documents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.hub.spaces>['documents']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHubSpacesSpaceIdDocumentsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHubSpacesSpaceIdMenusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hub.spaces>[0]>,
) {
  return ['hub', '/hub/spaces/{spaceId}/menus', toValue(params)] as const
}

export function getHubSpacesSpaceIdMenusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hub.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.hub.spaces>['menus']['get']>[0],
) {
  return {
    queryKey: computed(() => getHubSpacesSpaceIdMenusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hub
        .spaces(toValue(params))
        .menus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHubSpacesSpaceIdMenus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hub.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHubSpacesSpaceIdMenusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hub.spaces>['menus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHubSpacesSpaceIdMenusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hub
          .spaces(toValue(params))
          .menus.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostHubSpacesSpaceIdPayslipsMutationKey() {
  return ['hub', '/hub/spaces/{spaceId}/payslips', 'POST'] as const
}

export function getPostHubSpacesSpaceIdPayslipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['payslips']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hub.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['payslips']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.hub.spaces>['payslips']['post']>[0]
      options?: Parameters<ReturnType<typeof client.hub.spaces>['payslips']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHubSpacesSpaceIdPayslipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hub.spaces(toValue(params)).payslips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHubSpacesSpaceIdPayslips<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['payslips']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hub.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['payslips']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.hub.spaces>['payslips']['post']>[0]
            options?: Parameters<ReturnType<typeof client.hub.spaces>['payslips']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHubSpacesSpaceIdPayslipsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMenusQueryKey() {
  return ['menus', '/menus'] as const
}

export function getMenusQueryOptions(options?: Parameters<typeof client.menus.get>[0]) {
  return {
    queryKey: getMenusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.menus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMenus<
  TData = Extract<Awaited<ReturnType<typeof client.menus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.menus.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.menus.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.menus.get>>, { error: null }>['data'],
          ReturnType<typeof getMenusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.menus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMenusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.menus.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMenusMenuIdDocumentsMutationKey() {
  return ['menus', '/menus/{menuId}/documents', 'POST'] as const
}

export function getPostMenusMenuIdDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.menus>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.menus>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.menus>['documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.menus>['documents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.menus>['documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMenusMenuIdDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.menus(toValue(params)).documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMenusMenuIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.menus>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.menus>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.menus>['documents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.menus>['documents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.menus>['documents']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMenusMenuIdDocumentsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProfileQueryKey(options?: Parameters<typeof client.profile.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['profile', '/profile', keyArgs] as const
}

export function getProfileQueryOptions(options?: Parameters<typeof client.profile.get>[0]) {
  return {
    queryKey: getProfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProfile<
  TData = Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
          ReturnType<typeof getProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.profile.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProfileMutationKey() {
  return ['profile', '/profile', 'POST'] as const
}

export function getPostProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.profile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.profile.post>[0]
      options?: Parameters<typeof client.profile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.profile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.profile.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.profile.post>[0]
            options?: Parameters<typeof client.profile.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchProfileMutationKey() {
  return ['profile', '/profile', 'PATCH'] as const
}

export function getPatchProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.profile.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.profile.patch>[0]
      options?: Parameters<typeof client.profile.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.profile.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.profile.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.profile.patch>[0]
            options?: Parameters<typeof client.profile.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchProfileEmailMutationKey() {
  return ['profile', '/profile/email', 'PATCH'] as const
}

export function getPatchProfileEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.email.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.profile.email.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.profile.email.patch>[0]
      options?: Parameters<typeof client.profile.email.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProfileEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.profile.email.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProfileEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.email.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.profile.email.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.profile.email.patch>[0]
            options?: Parameters<typeof client.profile.email.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchProfileEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProfileIdFileQueryKey(
  options?: Parameters<(typeof client.profile)['id-file']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['profile', '/profile/id-file', keyArgs] as const
}

export function getProfileIdFileQueryOptions(
  options?: Parameters<(typeof client.profile)['id-file']['get']>[0],
) {
  return {
    queryKey: getProfileIdFileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.profile['id-file'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProfileIdFile<
  TData = Extract<
    Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProfileIdFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.profile)['id-file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProfileIdFileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.profile['id-file'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchProfileMobileMutationKey() {
  return ['profile', '/profile/mobile', 'PATCH'] as const
}

export function getPatchProfileMobileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.mobile.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.profile.mobile.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.profile.mobile.patch>[0]
      options?: Parameters<typeof client.profile.mobile.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProfileMobileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.profile.mobile.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProfileMobile<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.mobile.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.profile.mobile.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.profile.mobile.patch>[0]
            options?: Parameters<typeof client.profile.mobile.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchProfileMobileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRegistrationQueryKey(options: Parameters<typeof client.registration.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registration', '/registration', keyArgs] as const
}

export function getRegistrationQueryOptions(
  options: Parameters<typeof client.registration.get>[0],
) {
  return {
    queryKey: getRegistrationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registration.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRegistration<
  TData = Extract<Awaited<ReturnType<typeof client.registration.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registration.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.registration.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.registration.get>>, { error: null }>['data'],
          ReturnType<typeof getRegistrationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.registration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegistrationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registration.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRegistrationMutationKey() {
  return ['registration', '/registration', 'POST'] as const
}

export function getPostRegistrationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.registration.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.registration.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.registration.post>[0]
      options?: Parameters<typeof client.registration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegistrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.registration.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.registration.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.registration.post>[0]
            options?: Parameters<typeof client.registration.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegistrationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSessionQueryKey() {
  return ['session', '/session'] as const
}

export function getSessionQueryOptions(options?: Parameters<typeof client.session.get>[0]) {
  return {
    queryKey: getSessionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.session.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSession<
  TData = Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.session.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
          ReturnType<typeof getSessionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.session.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSessionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.session.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesQueryKey(options?: Parameters<typeof client.spaces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces', keyArgs] as const
}

export function getSpacesQueryOptions(options?: Parameters<typeof client.spaces.get>[0]) {
  return {
    queryKey: getSpacesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpaces<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
          ReturnType<typeof getSpacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.spaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpacesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spaces.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesMutationKey() {
  return ['spaces', '/spaces', 'POST'] as const
}

export function getPostSpacesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.spaces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.spaces.post>[0]
      options?: Parameters<typeof client.spaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpaces<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.spaces.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.spaces.post>[0]
            options?: Parameters<typeof client.spaces.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesAllQueryKey(options?: Parameters<typeof client.spaces.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/all', keyArgs] as const
}

export function getSpacesAllQueryOptions(options?: Parameters<typeof client.spaces.all.get>[0]) {
  return {
    queryKey: getSpacesAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spaces.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesAll<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.spaces.all.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.spaces.all.get>>, { error: null }>['data'],
          ReturnType<typeof getSpacesAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.spaces.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpacesAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spaces.all.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return ['spaces', '/spaces/{id}', toValue(params)] as const
}

export function getSpacesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSpacesIdMutationKey() {
  return ['spaces', '/spaces/{id}', 'DELETE'] as const
}

export function getDeleteSpacesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.spaces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.spaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesIdMutationKey() {
  return ['spaces', '/spaces/{id}', 'PATCH'] as const
}

export function getPatchSpacesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdAccountingYearQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['accounting-year']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/accounting-year', toValue(params), keyArgs] as const
}

export function getSpacesIdAccountingYearQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['accounting-year']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdAccountingYearQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['accounting-year'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdAccountingYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdAccountingYearQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['accounting-year']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdAccountingYearQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['accounting-year'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesIdAccountingYearMutationKey() {
  return ['spaces', '/spaces/{id}/accounting-year', 'POST'] as const
}

export function getPostSpacesIdAccountingYearMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['accounting-year']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['accounting-year']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdAccountingYearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['accounting-year'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdAccountingYear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['accounting-year']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['accounting-year']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesIdAccountingYearMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdCollectiveDecisionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['collective-decision']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/collective-decision', toValue(params), keyArgs] as const
}

export function getSpacesIdCollectiveDecisionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['collective-decision']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdCollectiveDecisionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['collective-decision'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdCollectiveDecision<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdCollectiveDecisionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['collective-decision']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdCollectiveDecisionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['collective-decision'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesIdCollectiveDecisionMutationKey() {
  return ['spaces', '/spaces/{id}/collective-decision', 'POST'] as const
}

export function getPostSpacesIdCollectiveDecisionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['collective-decision']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['collective-decision']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdCollectiveDecisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['collective-decision'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdCollectiveDecision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['collective-decision']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['collective-decision']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesIdCollectiveDecisionMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdCompanyEntitiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/company-entities', toValue(params), keyArgs] as const
}

export function getSpacesIdCompanyEntitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdCompanyEntitiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['company-entities'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdCompanyEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdCompanyEntitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdCompanyEntitiesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['company-entities'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesIdCompanyEntitiesMutationKey() {
  return ['spaces', '/spaces/{id}/company-entities', 'POST'] as const
}

export function getPostSpacesIdCompanyEntitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['company-entities']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdCompanyEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['company-entities'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdCompanyEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['company-entities']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesIdCompanyEntitiesMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdCompanyEntitiesAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/company-entities/all', toValue(params), keyArgs] as const
}

export function getSpacesIdCompanyEntitiesAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['all']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdCompanyEntitiesAllQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['company-entities'].all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdCompanyEntitiesAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['company-entities']['all']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['all']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdCompanyEntitiesAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdCompanyEntitiesAllQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['company-entities'].all.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesIdCompanyEntitiesCompanyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['company-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{id}/company-entities/{companyId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesIdCompanyEntitiesCompanyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['company-entities']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdCompanyEntitiesCompanyIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['company-entities'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdCompanyEntitiesCompanyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['company-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdCompanyEntitiesCompanyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdCompanyEntitiesCompanyIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['company-entities'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchSpacesIdCompanyEntitiesCompanyIdMutationKey() {
  return ['spaces', '/spaces/{id}/company-entities/{companyId}', 'PATCH'] as const
}

export function getPatchSpacesIdCompanyEntitiesCompanyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['company-entities']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesIdCompanyEntitiesCompanyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['company-entities'](toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesIdCompanyEntitiesCompanyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['company-entities']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesIdCompanyEntitiesCompanyIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdCompanyEntitiesPersonIdDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['company-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{id}/company-entities/{personId}/details',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesIdCompanyEntitiesPersonIdDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['company-entities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesIdCompanyEntitiesPersonIdDetailsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['company-entities'](toValue(params2))
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdCompanyEntitiesPersonIdDetails<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['company-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdCompanyEntitiesPersonIdDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdCompanyEntitiesPersonIdDetailsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['company-entities'](toValue(params2))
          .details.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesIdCompanyEntitiesPersonIdDetailsMutationKey() {
  return ['spaces', '/spaces/{id}/company-entities/{personId}/details', 'POST'] as const
}

export function getPostSpacesIdCompanyEntitiesPersonIdDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['company-entities']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdCompanyEntitiesPersonIdDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['company-entities'](toValue(params2))
        .details.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['company-entities']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesIdCompanyEntitiesPersonIdDetailsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesIdCompanyEntitiesPersonIdDetailsDesignationMutationKey() {
  return [
    'spaces',
    '/spaces/{id}/company-entities/{personId}/details/{designation}',
    'DELETE',
  ] as const
}

export function getDeleteSpacesIdCompanyEntitiesPersonIdDetailsDesignationMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['company-entities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesIdCompanyEntitiesPersonIdDetailsDesignationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['company-entities'](toValue(params2))
        .details(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['company-entities']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteSpacesIdCompanyEntitiesPersonIdDetailsDesignationMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSpacesIdDocumentsDownloadMutationKey() {
  return ['spaces', '/spaces/{id}/documents/download', 'POST'] as const
}

export function getPostSpacesIdDocumentsDownloadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['download']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['download']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['documents']['download']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['documents']['download']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdDocumentsDownloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .documents.download.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdDocumentsDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['download']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['download']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['documents']['download']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.spaces>['documents']['download']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesIdDocumentsDownloadMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdFoldersFolderIdPersonsMemberIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0]
  >,
) {
  return [
    'spaces',
    '/spaces/{id}/folders/{folderId}/persons/{memberId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getSpacesIdFoldersFolderIdPersonsMemberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesIdFoldersFolderIdPersonsMemberIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .persons(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdFoldersFolderIdPersonsMemberId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdFoldersFolderIdPersonsMemberIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesIdFoldersFolderIdPersonsMemberIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .persons(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchSpacesIdFoldersFolderIdPersonsMemberIdMutationKey() {
  return ['spaces', '/spaces/{id}/folders/{folderId}/persons/{memberId}', 'PATCH'] as const
}

export function getPatchSpacesIdFoldersFolderIdPersonsMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesIdFoldersFolderIdPersonsMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .persons(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesIdFoldersFolderIdPersonsMemberIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccessMutationKey() {
  return [
    'spaces',
    '/spaces/{id}/folders/{folderId}/persons/{memberId}/activeaccess',
    'PATCH',
  ] as const
}

export function getPatchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccessMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .persons(toValue(params3))
        .activeaccess.patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccessMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccessMutationKey() {
  return [
    'spaces',
    '/spaces/{id}/folders/{folderId}/persons/{memberId}/unactiveaccess',
    'PATCH',
  ] as const
}

export function getPatchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccessMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .persons(toValue(params3))
        .unactiveaccess.patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccessMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpaceMutationKey() {
  return [
    'spaces',
    '/spaces/{id}/folders/{folderId}/persons/{personId}/guest-in-space',
    'POST',
  ] as const
}

export function getPostSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpaceMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .persons(toValue(params3))
        ['guest-in-space'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpaceMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/groups', toValue(params), keyArgs] as const
}

export function getSpacesIdGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdGroupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesIdGroupsMutationKey() {
  return ['spaces', '/spaces/{id}/groups', 'POST'] as const
}

export function getPostSpacesIdGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['groups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['groups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['groups']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesIdGroupsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdGroupsAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['groups']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/groups/all', toValue(params), keyArgs] as const
}

export function getSpacesIdGroupsAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['groups']['all']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdGroupsAllQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .groups.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdGroupsAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdGroupsAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['groups']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdGroupsAllQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .groups.all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesIdGroupsGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['groups']>[0]>,
) {
  return ['spaces', '/spaces/{id}/groups/{groupId}', toValue(params), toValue(params2)] as const
}

export function getSpacesIdGroupsGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['groups']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdGroupsGroupIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .groups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdGroupsGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdGroupsGroupIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .groups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchSpacesIdGroupsGroupIdMutationKey() {
  return ['spaces', '/spaces/{id}/groups/{groupId}', 'PATCH'] as const
}

export function getPatchSpacesIdGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['groups']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesIdGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .groups(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesIdGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesIdGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesIdGroupsGroupIdFoldersFolderIdMutationKey() {
  return ['spaces', '/spaces/{id}/groups/{groupId}/folders/{folderId}', 'DELETE'] as const
}

export function getDeleteSpacesIdGroupsGroupIdFoldersFolderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesIdGroupsGroupIdFoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .groups(toValue(params2))
        .folders(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesIdGroupsGroupIdFoldersFolderIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesIdGroupsGroupIdFoldersFolderIdMutationKey() {
  return ['spaces', '/spaces/{id}/groups/{groupId}/folders/{folderId}', 'PATCH'] as const
}

export function getPatchSpacesIdGroupsGroupIdFoldersFolderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesIdGroupsGroupIdFoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .groups(toValue(params2))
        .folders(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesIdGroupsGroupIdFoldersFolderIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesIdGroupsGroupIdPersonsMemberIdMutationKey() {
  return ['spaces', '/spaces/{id}/groups/{groupId}/persons/{memberId}', 'DELETE'] as const
}

export function getDeleteSpacesIdGroupsGroupIdPersonsMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesIdGroupsGroupIdPersonsMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .groups(toValue(params2))
        .persons(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesIdGroupsGroupIdPersonsMemberIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesIdGroupsGroupIdPersonsMemberIdMutationKey() {
  return ['spaces', '/spaces/{id}/groups/{groupId}/persons/{memberId}', 'PATCH'] as const
}

export function getPatchSpacesIdGroupsGroupIdPersonsMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesIdGroupsGroupIdPersonsMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .groups(toValue(params2))
        .persons(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesIdGroupsGroupIdPersonsMemberIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdLegalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
) {
  return ['spaces', '/spaces/{id}/legal', toValue(params)] as const
}

export function getSpacesIdLegalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['legal']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdLegalQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .legal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdLegal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdLegalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['legal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdLegalQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .legal.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchSpacesIdLegalMutationKey() {
  return ['spaces', '/spaces/{id}/legal', 'PATCH'] as const
}

export function getPatchSpacesIdLegalMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['legal']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['legal']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesIdLegalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).legal.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesIdLegal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['legal']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['legal']['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesIdLegalMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdLogoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
) {
  return ['spaces', '/spaces/{id}/logo', toValue(params)] as const
}

export function getSpacesIdLogoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['logo']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdLogoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .logo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdLogo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdLogoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['logo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdLogoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .logo.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesIdPersonsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['persons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/persons', toValue(params), keyArgs] as const
}

export function getSpacesIdPersonsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['persons']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdPersonsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdPersons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdPersonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['persons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdPersonsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .persons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesIdPersonsMutationKey() {
  return ['spaces', '/spaces/{id}/persons', 'POST'] as const
}

export function getPostSpacesIdPersonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['persons']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['persons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdPersonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).persons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdPersons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['persons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['persons']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesIdPersonsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdPersonsAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['persons']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/persons/all', toValue(params), keyArgs] as const
}

export function getSpacesIdPersonsAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['persons']['all']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdPersonsAllQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdPersonsAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdPersonsAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['persons']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdPersonsAllQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .persons.all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchSpacesIdPersonsMemberIdPlayerMutationKey() {
  return ['spaces', '/spaces/{id}/persons/{memberId}/player', 'PATCH'] as const
}

export function getPatchSpacesIdPersonsMemberIdPlayerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesIdPersonsMemberIdPlayerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .player.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesIdPersonsMemberIdPlayer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesIdPersonsMemberIdPlayerMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdPersonsPersonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return ['spaces', '/spaces/{id}/persons/{personId}', toValue(params), toValue(params2)] as const
}

export function getSpacesIdPersonsPersonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdPersonsPersonIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdPersonsPersonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdPersonsPersonIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdPersonsPersonIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .persons(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSpacesIdPersonsPersonIdMutationKey() {
  return ['spaces', '/spaces/{id}/persons/{personId}', 'DELETE'] as const
}

export function getDeleteSpacesIdPersonsPersonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesIdPersonsPersonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesIdPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesIdPersonsPersonIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesIdPersonsPersonIdMutationKey() {
  return ['spaces', '/spaces/{id}/persons/{personId}', 'PATCH'] as const
}

export function getPatchSpacesIdPersonsPersonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesIdPersonsPersonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesIdPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesIdPersonsPersonIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdPersonsPersonIdDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{id}/persons/{personId}/details',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesIdPersonsPersonIdDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesIdPersonsPersonIdDetailsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdPersonsPersonIdDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdPersonsPersonIdDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdPersonsPersonIdDetailsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .persons(toValue(params2))
          .details.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesIdPersonsPersonIdDetailsMutationKey() {
  return ['spaces', '/spaces/{id}/persons/{personId}/details', 'POST'] as const
}

export function getPostSpacesIdPersonsPersonIdDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdPersonsPersonIdDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .details.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdPersonsPersonIdDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesIdPersonsPersonIdDetailsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesIdPersonsPersonIdDetailsDesignationMutationKey() {
  return ['spaces', '/spaces/{id}/persons/{personId}/details/{designation}', 'DELETE'] as const
}

export function getDeleteSpacesIdPersonsPersonIdDetailsDesignationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesIdPersonsPersonIdDetailsDesignationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .details(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['persons']>['details']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesIdPersonsPersonIdDetailsDesignationMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdPersonsPersonIdFoldersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{id}/persons/{personId}/folders',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesIdPersonsPersonIdFoldersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesIdPersonsPersonIdFoldersQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdPersonsPersonIdFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdPersonsPersonIdFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesIdPersonsPersonIdFoldersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .persons(toValue(params2))
          .folders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesIdPersonsPersonIdGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{id}/persons/{personId}/groups',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesIdPersonsPersonIdGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdPersonsPersonIdGroupsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdPersonsPersonIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdPersonsPersonIdGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdPersonsPersonIdGroupsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .persons(toValue(params2))
          .groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesIdPersonsPersonIdPortfoliosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{id}/persons/{personId}/portfolios',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesIdPersonsPersonIdPortfoliosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesIdPersonsPersonIdPortfoliosQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .portfolios.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdPersonsPersonIdPortfolios<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdPersonsPersonIdPortfoliosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdPersonsPersonIdPortfoliosQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .persons(toValue(params2))
          .portfolios.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesIdPersonsPersonIdPortfoliosMutationKey() {
  return ['spaces', '/spaces/{id}/persons/{personId}/portfolios', 'POST'] as const
}

export function getPostSpacesIdPersonsPersonIdPortfoliosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdPersonsPersonIdPortfoliosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .portfolios.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdPersonsPersonIdPortfolios<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesIdPersonsPersonIdPortfoliosMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesIdPortfoliosPortfolioIdPersonsMemberIdMutationKey() {
  return ['spaces', '/spaces/{id}/portfolios/{portfolioId}/persons/{memberId}', 'PATCH'] as const
}

export function getPatchSpacesIdPortfoliosPortfolioIdPersonsMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['portfolios']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesIdPortfoliosPortfolioIdPersonsMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .portfolios(toValue(params2))
        .persons(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['portfolios']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesIdPortfoliosPortfolioIdPersonsMemberIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdProfessionalVehiclesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/professional-vehicles', toValue(params), keyArgs] as const
}

export function getSpacesIdProfessionalVehiclesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdProfessionalVehiclesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['professional-vehicles'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdProfessionalVehicles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdProfessionalVehiclesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdProfessionalVehiclesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['professional-vehicles'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesIdProfessionalVehiclesMutationKey() {
  return ['spaces', '/spaces/{id}/professional-vehicles', 'POST'] as const
}

export function getPostSpacesIdProfessionalVehiclesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdProfessionalVehiclesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['professional-vehicles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdProfessionalVehicles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.spaces>['professional-vehicles']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesIdProfessionalVehiclesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdSettingsNf203LogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
) {
  return ['spaces', '/spaces/{id}/settings/nf203/logs', toValue(params)] as const
}

export function getSpacesIdSettingsNf203LogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdSettingsNf203LogsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .settings.nf203.logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdSettingsNf203Logs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdSettingsNf203LogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdSettingsNf203LogsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .settings.nf203.logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesIdSettingsNf203LogsMutationKey() {
  return ['spaces', '/spaces/{id}/settings/nf203/logs', 'POST'] as const
}

export function getPostSpacesIdSettingsNf203LogsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdSettingsNf203LogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .settings.nf203.logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdSettingsNf203Logs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesIdSettingsNf203LogsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
) {
  return ['spaces', '/spaces/{id}/status', toValue(params)] as const
}

export function getSpacesIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesIdStatusMutationKey() {
  return ['spaces', '/spaces/{id}/status', 'POST'] as const
}

export function getPostSpacesIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['status']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['status']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['status']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['status']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesIdStatusMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesIdStatusCodeMutationKey() {
  return ['spaces', '/spaces/{id}/status/{code}', 'DELETE'] as const
}

export function getDeleteSpacesIdStatusCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['status']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesIdStatusCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .status(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesIdStatusCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['status']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['status']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesIdStatusCodeMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdTaxContractsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
) {
  return ['spaces', '/spaces/{id}/tax-contracts', toValue(params)] as const
}

export function getSpacesIdTaxContractsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdTaxContractsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['tax-contracts'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdTaxContracts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdTaxContractsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdTaxContractsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['tax-contracts'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesIdTaxContractsMutationKey() {
  return ['spaces', '/spaces/{id}/tax-contracts', 'POST'] as const
}

export function getPostSpacesIdTaxContractsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdTaxContractsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['tax-contracts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdTaxContracts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesIdTaxContractsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesIdTriggersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
) {
  return ['spaces', '/spaces/{id}/triggers', toValue(params)] as const
}

export function getSpacesIdTriggersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['triggers']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesIdTriggersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .triggers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesIdTriggers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesIdTriggersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['triggers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesIdTriggersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .triggers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesIdTriggersNameMutationKey() {
  return ['spaces', '/spaces/{id}/triggers/{name}', 'POST'] as const
}

export function getPostSpacesIdTriggersNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['triggers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesIdTriggersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .triggers(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesIdTriggersName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['triggers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesIdTriggersNameMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesIdTriggersNameMutationKey() {
  return ['spaces', '/spaces/{id}/triggers/{name}', 'DELETE'] as const
}

export function getDeleteSpacesIdTriggersNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['triggers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesIdTriggersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .triggers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesIdTriggersName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['triggers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesIdTriggersNameMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdCommonFoldersIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/common-folders/{id}', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdCommonFoldersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['common-folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdCommonFoldersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['common-folders'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesSpaceIdCommonFoldersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['common-folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdCommonFoldersIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdCommonFoldersIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/common-folders/{id}', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdCommonFoldersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['common-folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdCommonFoldersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['common-folders'](toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesSpaceIdCommonFoldersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['common-folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdCommonFoldersIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdCompanyEntitiesIdFollowUpsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['company-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/company-entities/{id}/follow-ups',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdCompanyEntitiesIdFollowUpsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['company-entities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['company-entities']>['follow-ups']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdCompanyEntitiesIdFollowUpsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['company-entities'](toValue(params2))
        ['follow-ups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdCompanyEntitiesIdFollowUps<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['company-entities']>['follow-ups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['company-entities']>['follow-ups']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['company-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['company-entities']
                >['follow-ups']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['company-entities']
                >['follow-ups']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdCompanyEntitiesIdFollowUpsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['company-entities']>['follow-ups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdCompanyEntitiesIdFollowUpsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['company-entities'](toValue(params2))
          ['follow-ups'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdCustomersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['customers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/customers', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdCustomersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['customers']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdCustomersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .customers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdCustomers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdCustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['customers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdCustomersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .customers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdCustomersAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['customers']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/customers/all', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdCustomersAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['customers']['all']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdCustomersAllQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .customers.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdCustomersAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdCustomersAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['customers']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdCustomersAllQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .customers.all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdDocumentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/documents', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['documents']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdDocumentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdDocumentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .documents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdDocumentsDocumentIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/documents/{documentId}', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .documents(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesSpaceIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdDocumentsDocumentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdDocumentsDocumentIdExtendQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/documents/{documentId}/extend',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdDocumentsDocumentIdExtendQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdDocumentsDocumentIdExtendQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .documents(toValue(params2))
        .extend.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdDocumentsDocumentIdExtend<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdDocumentsDocumentIdExtendQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdDocumentsDocumentIdExtendQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .documents(toValue(params2))
          .extend.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdDocumentsDocumentIdExtendMutationKey() {
  return ['spaces', '/spaces/{spaceId}/documents/{documentId}/extend', 'POST'] as const
}

export function getPostSpacesSpaceIdDocumentsDocumentIdExtendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdDocumentsDocumentIdExtendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .documents(toValue(params2))
        .extend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdDocumentsDocumentIdExtend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdDocumentsDocumentIdExtendMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdDocumentsDocumentIdFoldersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/documents/{documentId}/folders',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdDocumentsDocumentIdFoldersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdDocumentsDocumentIdFoldersQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .documents(toValue(params2))
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdDocumentsDocumentIdFolders<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdDocumentsDocumentIdFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdDocumentsDocumentIdFoldersQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .documents(toValue(params2))
          .folders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdDocumentsDocumentIdMailingMutationKey() {
  return ['spaces', '/spaces/{spaceId}/documents/{documentId}/mailing', 'POST'] as const
}

export function getPostSpacesSpaceIdDocumentsDocumentIdMailingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdDocumentsDocumentIdMailingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .documents(toValue(params2))
        .mailing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdDocumentsDocumentIdMailing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdDocumentsDocumentIdMailingMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdDocumentsDocumentIdMailingpriceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/documents/{documentId}/mailingprice',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdDocumentsDocumentIdMailingpriceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdDocumentsDocumentIdMailingpriceQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .documents(toValue(params2))
        .mailingprice.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdDocumentsDocumentIdMailingprice<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdDocumentsDocumentIdMailingpriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdDocumentsDocumentIdMailingpriceQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .documents(toValue(params2))
          .mailingprice.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdDocumentsDocumentIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/documents/{documentId}/versions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdDocumentsDocumentIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdDocumentsDocumentIdVersionsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .documents(toValue(params2))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdDocumentsDocumentIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdDocumentsDocumentIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdDocumentsDocumentIdVersionsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .documents(toValue(params2))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdDocumentsDocumentIdVersionsMutationKey() {
  return ['spaces', '/spaces/{spaceId}/documents/{documentId}/versions', 'POST'] as const
}

export function getPostSpacesSpaceIdDocumentsDocumentIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdDocumentsDocumentIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .documents(toValue(params2))
        .versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdDocumentsDocumentIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdDocumentsDocumentIdVersionsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/documents/{documentId}/versions/current',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['current']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .documents(toValue(params2))
        .versions.current.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdDocumentsDocumentIdVersionsCurrent<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['current']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['current']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['documents']
                >['versions']['current']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['documents']
                >['versions']['current']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['current']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .documents(toValue(params2))
          .versions.current.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdDocumentsIdAccessQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/documents/{id}/access',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdDocumentsIdAccessQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdDocumentsIdAccessQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .documents(toValue(params2))
        .access.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdDocumentsIdAccess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdDocumentsIdAccessQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdDocumentsIdAccessQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .documents(toValue(params2))
          .access.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdDocumentsIdAccountingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/documents/{id}/accounting',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdDocumentsIdAccountingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdDocumentsIdAccountingQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .documents(toValue(params2))
        .accounting.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdDocumentsIdAccounting<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdDocumentsIdAccountingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdDocumentsIdAccountingQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .documents(toValue(params2))
          .accounting.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdDocumentsIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/documents/{id}/download',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdDocumentsIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdDocumentsIdDownloadQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .documents(toValue(params2))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdDocumentsIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdDocumentsIdDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdDocumentsIdDownloadQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .documents(toValue(params2))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdEmployeesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['employees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/employees', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdEmployeesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['employees']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdEmployeesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .employees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdEmployees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdEmployeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['employees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdEmployeesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .employees.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdEmployeesAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['employees']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/employees/all', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdEmployeesAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['employees']['all']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdEmployeesAllQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .employees.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdEmployeesAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdEmployeesAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['employees']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdEmployeesAllQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .employees.all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdEmployersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['employers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/employers', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdEmployersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['employers']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdEmployersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .employers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdEmployers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdEmployersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['employers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdEmployersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .employers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdEmployersAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['employers']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/employers/all', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdEmployersAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['employers']['all']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdEmployersAllQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .employers.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdEmployersAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdEmployersAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['employers']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdEmployersAllQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .employers.all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdExtendQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
) {
  return ['spaces', '/spaces/{spaceId}/extend', toValue(params)] as const
}

export function getSpacesSpaceIdExtendQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['extend']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdExtendQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .extend.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdExtend<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdExtendQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['extend']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdExtendQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .extend.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdExtendMutationKey() {
  return ['spaces', '/spaces/{spaceId}/extend', 'POST'] as const
}

export function getPostSpacesSpaceIdExtendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spaces>['extend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spaces>['extend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdExtendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spaces(toValue(params)).extend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdExtend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.spaces>['extend']['post']>[0]
            options?: Parameters<ReturnType<typeof client.spaces>['extend']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdExtendMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdFoldersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['folders']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdFoldersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['folders']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/all', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdFoldersAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['folders']['all']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersAllQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['folders']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdFoldersAllQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders.all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/bank-statements/{documentId}',
    'DELETE',
  ] as const
}

export function getDeleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['bank-statements'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/bank-statements/{documentId}',
    'PATCH',
  ] as const
}

export function getPatchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['bank-statements'](toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/contractual-documents/{documentId}',
    'DELETE',
  ] as const
}

export function getDeleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['contractual-documents'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/contractual-documents/{documentId}',
    'PATCH',
  ] as const
}

export function getPatchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['contractual-documents'](toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/corporate-tax-declarations/{documentId}',
    'DELETE',
  ] as const
}

export function getDeleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['corporate-tax-declarations'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.spaces>['folders']
                  >['corporate-tax-declarations']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/corporate-tax-declarations/{documentId}',
    'PATCH',
  ] as const
}

export function getPatchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['corporate-tax-declarations'](toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.spaces>['folders']
                  >['corporate-tax-declarations']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/expense-proofs/{documentId}',
    'DELETE',
  ] as const
}

export function getDeleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['expense-proofs'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/expense-proofs/{documentId}',
    'PATCH',
  ] as const
}

export function getPatchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['expense-proofs'](toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/expense-reports/{documentId}',
    'DELETE',
  ] as const
}

export function getDeleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['expense-reports'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/expense-reports/{documentId}',
    'PATCH',
  ] as const
}

export function getPatchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['expense-reports'](toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{folderId}/invoices/{documentId}', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .invoices(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{folderId}/invoices/{documentId}', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .invoices(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
    >[0]
  >,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/nominative-social-declarations/{documentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['nominative-social-declarations'](toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['nominative-social-declarations'](toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/other-taxes/{documentId}',
    'DELETE',
  ] as const
}

export function getDeleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>[0]
  >,
) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['other-taxes'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/other-taxes/{documentId}',
    'PATCH',
  ] as const
}

export function getPatchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>[0]
  >,
) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['other-taxes'](toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{folderId}/payrolls/{documentId}', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .payrolls(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{folderId}/payrolls/{documentId}', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .payrolls(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefreshMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/payrolls/{documentId}/refresh',
    'POST',
  ] as const
}

export function getPostSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefreshMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .payrolls(toValue(params3))
        .refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefreshMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{folderId}/payslips/{documentId}', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .payslips(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{folderId}/payslips/{documentId}', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .payslips(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/social-contracts/{documentId}',
    'DELETE',
  ] as const
}

export function getDeleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['social-contracts'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/social-contracts/{documentId}',
    'PATCH',
  ] as const
}

export function getPatchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['social-contracts'](toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/social-declarations/{documentId}',
    'DELETE',
  ] as const
}

export function getDeleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['social-declarations'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/social-declarations/{documentId}',
    'PATCH',
  ] as const
}

export function getPatchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['social-declarations'](toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/vat-declarations/{documentId}',
    'DELETE',
  ] as const
}

export function getDeleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['vat-declarations'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{folderId}/vat-declarations/{documentId}',
    'PATCH',
  ] as const
}

export function getPatchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['vat-declarations'](toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}', toValue(params), toValue(params2)] as const
}

export function getSpacesSpaceIdFoldersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdFoldersIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesSpaceIdFoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersIdAccountingYearMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/accounting-year', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersIdAccountingYearMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersIdAccountingYearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['accounting-year'].delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdAccountingYearMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdAccountingYearMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/accounting-year', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersIdAccountingYearMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdAccountingYearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['accounting-year'].patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['accounting-year']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersIdAccountingYearMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdAccountingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/accountings',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdAccountingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdAccountingsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .accountings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdAccountings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdAccountingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdAccountingsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .accountings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdAccountingsJournalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/accountings-journal',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdAccountingsJournalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdAccountingsJournalQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['accountings-journal'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdAccountingsJournal<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['accountings-journal']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['accountings-journal']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdAccountingsJournalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdAccountingsJournalQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['accountings-journal'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdBankQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/bank',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdFoldersIdBankQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdBankQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .bank.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdBank<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdBankQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdFoldersIdBankQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .bank.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersIdBankMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/bank', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersIdBankMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersIdBankMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .bank.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesSpaceIdFoldersIdBank<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdBankMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdBankMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/bank', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersIdBankMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdBankMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .bank.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesSpaceIdFoldersIdBank<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersIdBankMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdBankStatementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/bank-statements',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdBankStatementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdBankStatementsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['bank-statements'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdBankStatements<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdBankStatementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdBankStatementsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['bank-statements'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdBankStatementsMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/bank-statements', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdBankStatementsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdBankStatementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['bank-statements'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdFoldersIdBankStatements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdBankStatementsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdCollectiveDecisionMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/collective-decision', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersIdCollectiveDecisionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['collective-decision']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['collective-decision']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['collective-decision']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['collective-decision']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdCollectiveDecisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['collective-decision'].patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['collective-decision']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersIdCollectiveDecisionMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdCommonFoldersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/common-folders',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdCommonFoldersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdCommonFoldersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['common-folders'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdCommonFolders<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdCommonFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdCommonFoldersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['common-folders'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdCommonFoldersMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/common-folders', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdCommonFoldersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdCommonFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['common-folders'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdFoldersIdCommonFolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdCommonFoldersMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdCommonFoldersAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/common-folders/all',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdCommonFoldersAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdCommonFoldersAllQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['common-folders'].all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdCommonFoldersAll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['common-folders']['all']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['common-folders']['all']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdCommonFoldersAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdCommonFoldersAllQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['common-folders'].all.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdContractingPartnerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/contracting-partner',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdFoldersIdContractingPartnerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdContractingPartnerQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['contracting-partner'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdContractingPartner<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['contracting-partner']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['contracting-partner']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdContractingPartnerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdContractingPartnerQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['contracting-partner'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdContractingPartnerSpaceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/contracting-partner/space',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdFoldersIdContractingPartnerSpaceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['space']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdContractingPartnerSpaceQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['contracting-partner'].space.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdContractingPartnerSpace<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.spaces>['folders']
        >['contracting-partner']['space']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdContractingPartnerSpaceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['space']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdContractingPartnerSpaceQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['contracting-partner'].space.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdContractualDocumentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/contractual-documents',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdContractualDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdContractualDocumentsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['contractual-documents'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdContractualDocuments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['contractual-documents']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['contractual-documents']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdContractualDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdContractualDocumentsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['contractual-documents'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdContractualDocumentsMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/contractual-documents', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdContractualDocumentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdContractualDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['contractual-documents'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['contractual-documents']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdContractualDocumentsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdContractualRelationshipQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/contractual-relationship',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdFoldersIdContractualRelationshipQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-relationship']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdContractualRelationshipQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['contractual-relationship'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdContractualRelationship<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-relationship']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-relationship']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdContractualRelationshipQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-relationship']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdContractualRelationshipQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['contractual-relationship'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/coporate-tax-declarations',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['coporate-tax-declarations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdCoporateTaxDeclarations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['coporate-tax-declarations'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdCoporateTaxDeclarationsMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/coporate-tax-declarations', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdCoporateTaxDeclarationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdCoporateTaxDeclarationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['coporate-tax-declarations'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdCoporateTaxDeclarationsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdCustomerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/customer',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdFoldersIdCustomerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdCustomerQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .customer.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdCustomer<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdCustomerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdFoldersIdCustomerQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .customer.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersIdCustomerMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/customer', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersIdCustomerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersIdCustomerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .customer.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesSpaceIdFoldersIdCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdCustomerMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdCustomerMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/customer', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersIdCustomerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdCustomerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .customer.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesSpaceIdFoldersIdCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersIdCustomerMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdDeliveriesJournalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/deliveries-journal',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdDeliveriesJournalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdDeliveriesJournalQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['deliveries-journal'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdDeliveriesJournal<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdDeliveriesJournalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdDeliveriesJournalQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['deliveries-journal'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdDocumentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/documents',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdDocumentsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdDocuments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdDocumentsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .documents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdDocumentsMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/documents', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdDocumentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdFoldersIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdDocumentsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetachMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/documents/{documentId}/detach',
    'PATCH',
  ] as const
}

export function getPatchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetachMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .documents(toValue(params3))
        .detach.patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetachMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdEmployeeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/employee',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdFoldersIdEmployeeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdEmployeeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .employee.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdEmployee<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdEmployeeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdFoldersIdEmployeeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .employee.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersIdEmployeeMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/employee', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersIdEmployeeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersIdEmployeeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .employee.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesSpaceIdFoldersIdEmployee<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdEmployeeMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdEmployeeMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/employee', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersIdEmployeeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdEmployeeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .employee.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesSpaceIdFoldersIdEmployee<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersIdEmployeeMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdExpenseProofsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/expense-proofs',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdExpenseProofsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdExpenseProofsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['expense-proofs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdExpenseProofs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdExpenseProofsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdExpenseProofsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['expense-proofs'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdExpenseProofsMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/expense-proofs', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdExpenseProofsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdExpenseProofsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['expense-proofs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdFoldersIdExpenseProofs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdExpenseProofsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdExpenseReportsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/expense-reports',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdExpenseReportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdExpenseReportsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['expense-reports'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdExpenseReports<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdExpenseReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdExpenseReportsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['expense-reports'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdExpenseReportsMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/expense-reports', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdExpenseReportsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdExpenseReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['expense-reports'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdFoldersIdExpenseReports<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdExpenseReportsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
    >['expense-proofs']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['expense-reports'](toValue(params3))
        ['expense-proofs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofs<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
        >['expense-proofs']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
      >['expense-proofs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['expense-reports'](toValue(params3))
          ['expense-proofs'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdInsuranceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/insurance',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdFoldersIdInsuranceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdInsuranceQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .insurance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdInsurance<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdInsuranceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdFoldersIdInsuranceQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .insurance.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersIdInsuranceMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/insurance', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersIdInsuranceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersIdInsuranceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .insurance.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesSpaceIdFoldersIdInsurance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdInsuranceMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdInsuranceMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/insurance', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersIdInsuranceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdInsuranceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .insurance.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesSpaceIdFoldersIdInsurance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersIdInsuranceMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdInvoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/invoices',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdInvoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdInvoicesQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdInvoicesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .invoices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdInvoicesMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/invoices', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdInvoicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdFoldersIdInvoices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdInvoicesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdLegalEntityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/legal-entity',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdFoldersIdLegalEntityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdLegalEntityQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['legal-entity'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdLegalEntity<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdLegalEntityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdFoldersIdLegalEntityQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['legal-entity'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdLoanQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/loan',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdFoldersIdLoanQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdLoanQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .loan.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdLoan<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdLoanQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdFoldersIdLoanQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .loan.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersIdLoanMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/loan', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersIdLoanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersIdLoanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .loan.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesSpaceIdFoldersIdLoan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdLoanMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdLoanMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/loan', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersIdLoanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdLoanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .loan.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesSpaceIdFoldersIdLoan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersIdLoanMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdMessagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/messages',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdMessagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdMessagesQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdMessagesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .messages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdMessagesMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/messages', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdFoldersIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdMessagesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdMessagesMessageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>[0]
  >,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/messages/{messageId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getSpacesSpaceIdFoldersIdMessagesMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdMessagesMessageIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .messages(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdMessagesMessageId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdMessagesMessageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdMessagesMessageIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .messages(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdMessagesMessageIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/messages/{messageId}', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersIdMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .messages(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersIdMessagesMessageIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/nominative-social-declarations',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['nominative-social-declarations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdNominativeSocialDeclarations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.spaces>['folders']
        >['nominative-social-declarations']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.spaces>['folders']
      >['nominative-social-declarations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['nominative-social-declarations'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdOtherTaxesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/other-taxes',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdOtherTaxesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdOtherTaxesQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['other-taxes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdOtherTaxes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdOtherTaxesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdOtherTaxesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['other-taxes'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdOtherTaxesMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/other-taxes', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdOtherTaxesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdOtherTaxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['other-taxes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdFoldersIdOtherTaxes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdOtherTaxesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdPasswordsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/passwords',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdFoldersIdPasswordsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdPasswordsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .passwords.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdPasswords<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdPasswordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdFoldersIdPasswordsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .passwords.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdPasswordsMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/passwords', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdPasswordsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdPasswordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .passwords.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdFoldersIdPasswords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdPasswordsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdPasswordsPasswordIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>[0]
  >,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getSpacesSpaceIdFoldersIdPasswordsPasswordIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdPasswordsPasswordIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .passwords(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdPasswordsPasswordId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdPasswordsPasswordIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdPasswordsPasswordIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .passwords(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersIdPasswordsPasswordIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersIdPasswordsPasswordIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersIdPasswordsPasswordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .passwords(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdPasswordsPasswordIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdPasswordsPasswordIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersIdPasswordsPasswordIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdPasswordsPasswordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .passwords(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersIdPasswordsPasswordIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdPayrollsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/payrolls',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdPayrollsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdPayrollsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .payrolls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdPayrolls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdPayrollsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdPayrollsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .payrolls.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdPayrollsMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/payrolls', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdPayrollsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdPayrollsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .payrolls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdFoldersIdPayrolls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdPayrollsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/payrolls/{payrollId}/nominative-social-declaration',
    'POST',
  ] as const
}

export function getPostSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .payrolls(toValue(params3))
        ['nominative-social-declaration'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/payrolls/{payrollId}/nominative-social-declaration',
    'DELETE',
  ] as const
}

export function getDeleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .payrolls(toValue(params3))
        ['nominative-social-declaration'].delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdPayslipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/payslips',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdPayslipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdPayslipsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .payslips.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdPayslips<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdPayslipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdPayslipsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .payslips.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdPayslipsMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/payslips', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdPayslipsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdPayslipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .payslips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdFoldersIdPayslips<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdPayslipsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersIdPortfolioPortfolioIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/portfolio/{portfolioId}', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersIdPortfolioPortfolioIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersIdPortfolioPortfolioIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .portfolio(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdPortfolioPortfolioIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersIdProfessionalVehicleMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/professional-vehicle', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersIdProfessionalVehicleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersIdProfessionalVehicleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['professional-vehicle'].delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdProfessionalVehicleMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdProfessionalVehicleMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/professional-vehicle', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersIdProfessionalVehicleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['professional-vehicle']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdProfessionalVehicleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['professional-vehicle'].patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['professional-vehicle']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersIdProfessionalVehicleMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdProviderQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/provider',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdFoldersIdProviderQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdProviderQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .provider.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdProvider<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdProviderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdFoldersIdProviderQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .provider.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersIdProviderMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/provider', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersIdProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersIdProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .provider.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesSpaceIdFoldersIdProvider<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdProviderMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdProviderMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/provider', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersIdProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .provider.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesSpaceIdFoldersIdProvider<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersIdProviderMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdRequiredDocumentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/required-documents',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdFoldersIdRequiredDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdRequiredDocumentsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['required-documents'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdRequiredDocuments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdRequiredDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdFoldersIdRequiredDocumentsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['required-documents'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/required-documents/{requireddocumentid}',
    'POST',
  ] as const
}

export function getPostSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['required-documents'](toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/required-documents/{requireddocumentid}',
    'PATCH',
  ] as const
}

export function getPatchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['required-documents'](toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentIdMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/required-documents/{requireddocumentid}/documents/{documentId}',
    'DELETE',
  ] as const
}

export function getDeleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
      >['documents']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['required-documents'](toValue(params3))
        .documents(toValue(params4))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
      >['documents']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdSectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/sections',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdFoldersIdSectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdSectionsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        .sections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdSectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdFoldersIdSectionsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          .sections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdSocialContractsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/social-contracts',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdSocialContractsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdSocialContractsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['social-contracts'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdSocialContracts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdSocialContractsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdSocialContractsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['social-contracts'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdSocialContractsMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/social-contracts', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdSocialContractsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdSocialContractsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['social-contracts'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdSocialContractsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdSocialDeclarationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/social-declarations',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdSocialDeclarationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdSocialDeclarationsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['social-declarations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdSocialDeclarations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['social-declarations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['social-declarations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdSocialDeclarationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdSocialDeclarationsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['social-declarations'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdSocialDeclarationsMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/social-declarations', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdSocialDeclarationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdSocialDeclarationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['social-declarations'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['folders']
                >['social-declarations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdSocialDeclarationsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdSocialRegimesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/social-regimes',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdFoldersIdSocialRegimesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdFoldersIdSocialRegimesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['social-regimes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdSocialRegimes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdSocialRegimesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdFoldersIdSocialRegimesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['social-regimes'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersIdSocialRegimesMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/social-regimes', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersIdSocialRegimesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersIdSocialRegimesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['social-regimes'].delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdSocialRegimesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdSocialRegimesMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/social-regimes', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersIdSocialRegimesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdSocialRegimesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['social-regimes'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesSpaceIdFoldersIdSocialRegimes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersIdSocialRegimesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdSumInvoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/sum-invoices',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdSumInvoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdSumInvoicesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['sum-invoices'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdSumInvoices<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdSumInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdSumInvoicesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['sum-invoices'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersIdTaxContractMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/tax-contract', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersIdTaxContractMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersIdTaxContractMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['tax-contract'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesSpaceIdFoldersIdTaxContract<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdTaxContractMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdFoldersIdTaxContractMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/tax-contract', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdFoldersIdTaxContractMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdFoldersIdTaxContractMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['tax-contract'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesSpaceIdFoldersIdTaxContract<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdFoldersIdTaxContractMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdVatDeclarationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/vat-declarations',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSpacesSpaceIdFoldersIdVatDeclarationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdVatDeclarationsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['vat-declarations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdVatDeclarations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdVatDeclarationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdVatDeclarationsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))
          ['vat-declarations'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdVatDeclarationsMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/vat-declarations', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdVatDeclarationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdVatDeclarationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))
        ['vat-declarations'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdVatDeclarationsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdFoldersIdDocumentClassQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/folders/{id}/{documentClass}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getSpacesSpaceIdFoldersIdDocumentClassQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdFoldersIdDocumentClassQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdFoldersIdDocumentClass<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdFoldersIdDocumentClassQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdFoldersIdDocumentClassQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .folders(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdFoldersIdDocumentClassMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/{documentClass}', 'POST'] as const
}

export function getPostSpacesSpaceIdFoldersIdDocumentClassMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdFoldersIdDocumentClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdFoldersIdDocumentClass<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdFoldersIdDocumentClassMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdFoldersIdDocumentClassMutationKey() {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/{documentClass}', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdFoldersIdDocumentClassMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdFoldersIdDocumentClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .folders(toValue(params2))(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesSpaceIdFoldersIdDocumentClass<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['folders']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdDocumentClassMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLegalEntitiesIdBanksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/banks',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdLegalEntitiesIdBanksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdBanksQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .banks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLegalEntitiesIdBanks<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdBanksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdBanksQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['legal-entities'](toValue(params2))
          .banks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdLegalEntitiesIdBanksMutationKey() {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/banks', 'POST'] as const
}

export function getPostSpacesSpaceIdLegalEntitiesIdBanksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdLegalEntitiesIdBanksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .banks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdLegalEntitiesIdBanks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdLegalEntitiesIdBanksMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLegalEntitiesIdBanksAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/banks/all',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdLegalEntitiesIdBanksAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['all']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdBanksAllQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .banks.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLegalEntitiesIdBanksAll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['all']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['legal-entities']
                >['banks']['all']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['legal-entities']
                >['banks']['all']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdBanksAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdBanksAllQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['legal-entities'](toValue(params2))
          .banks.all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLegalEntitiesIdContractsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/contracts',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdLegalEntitiesIdContractsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdContractsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .contracts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLegalEntitiesIdContracts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdContractsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdContractsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['legal-entities'](toValue(params2))
          .contracts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/contractual-relationships',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.spaces>['legal-entities']
    >['contractual-relationships']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        ['contractual-relationships'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLegalEntitiesIdContractualRelationships<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.spaces>['legal-entities']
        >['contractual-relationships']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.spaces>['legal-entities']
      >['contractual-relationships']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['legal-entities'](toValue(params2))
          ['contractual-relationships'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/contractual-relationships/all',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.spaces>['legal-entities']
    >['contractual-relationships']['all']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        ['contractual-relationships'].all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.spaces>['legal-entities']
        >['contractual-relationships']['all']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.spaces>['legal-entities']
      >['contractual-relationships']['all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['legal-entities'](toValue(params2))
          ['contractual-relationships'].all.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLegalEntitiesIdCustomersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/customers',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdLegalEntitiesIdCustomersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdCustomersQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .customers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLegalEntitiesIdCustomers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdCustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdCustomersQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['legal-entities'](toValue(params2))
          .customers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdLegalEntitiesIdCustomersMutationKey() {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/customers', 'POST'] as const
}

export function getPostSpacesSpaceIdLegalEntitiesIdCustomersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdLegalEntitiesIdCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .customers.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdLegalEntitiesIdCustomersMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLegalEntitiesIdCustomersAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/customers/all',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdLegalEntitiesIdCustomersAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['all']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdCustomersAllQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .customers.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLegalEntitiesIdCustomersAll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['all']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdCustomersAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdLegalEntitiesIdCustomersAllQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['legal-entities'](toValue(params2))
          .customers.all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLegalEntitiesIdInsurancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/insurances',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdLegalEntitiesIdInsurancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdInsurancesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .insurances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLegalEntitiesIdInsurances<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdInsurancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdInsurancesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['legal-entities'](toValue(params2))
          .insurances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdLegalEntitiesIdInsurancesMutationKey() {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/insurances', 'POST'] as const
}

export function getPostSpacesSpaceIdLegalEntitiesIdInsurancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdLegalEntitiesIdInsurancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .insurances.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdLegalEntitiesIdInsurancesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLegalEntitiesIdInsurancesAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/insurances/all',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdLegalEntitiesIdInsurancesAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['all']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdInsurancesAllQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .insurances.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLegalEntitiesIdInsurancesAll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['all']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdInsurancesAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdLegalEntitiesIdInsurancesAllQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['legal-entities'](toValue(params2))
          .insurances.all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLegalEntitiesIdLoansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/loans',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdLegalEntitiesIdLoansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdLoansQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .loans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLegalEntitiesIdLoans<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdLoansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdLoansQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['legal-entities'](toValue(params2))
          .loans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdLegalEntitiesIdLoansMutationKey() {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/loans', 'POST'] as const
}

export function getPostSpacesSpaceIdLegalEntitiesIdLoansMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdLegalEntitiesIdLoansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .loans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdLegalEntitiesIdLoans<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdLegalEntitiesIdLoansMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLegalEntitiesIdLoansAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/loans/all',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdLegalEntitiesIdLoansAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['all']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdLoansAllQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .loans.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLegalEntitiesIdLoansAll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['all']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['legal-entities']
                >['loans']['all']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['legal-entities']
                >['loans']['all']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdLoansAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdLoansAllQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['legal-entities'](toValue(params2))
          .loans.all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLegalEntitiesIdProvidersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/providers',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdLegalEntitiesIdProvidersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdProvidersQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .providers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLegalEntitiesIdProviders<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdProvidersQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['legal-entities'](toValue(params2))
          .providers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdLegalEntitiesIdProvidersMutationKey() {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/providers', 'POST'] as const
}

export function getPostSpacesSpaceIdLegalEntitiesIdProvidersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdLegalEntitiesIdProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .providers.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdLegalEntitiesIdProvidersMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLegalEntitiesIdProvidersAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/providers/all',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdLegalEntitiesIdProvidersAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['all']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdProvidersAllQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        .providers.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLegalEntitiesIdProvidersAll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['all']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['all']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdProvidersAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdLegalEntitiesIdProvidersAllQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['legal-entities'](toValue(params2))
          .providers.all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLegalEntitiesIdSocialRegimesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/social-regimes',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdLegalEntitiesIdSocialRegimesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdLegalEntitiesIdSocialRegimesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        ['social-regimes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLegalEntitiesIdSocialRegimes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['legal-entities']
                >['social-regimes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['legal-entities']
                >['social-regimes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdSocialRegimesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdLegalEntitiesIdSocialRegimesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['legal-entities'](toValue(params2))
          ['social-regimes'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdLegalEntitiesIdSocialRegimesMutationKey() {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/social-regimes', 'POST'] as const
}

export function getPostSpacesSpaceIdLegalEntitiesIdSocialRegimesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdLegalEntitiesIdSocialRegimesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        ['social-regimes'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['legal-entities']
                >['social-regimes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdLegalEntitiesIdSocialRegimesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/legal-entities/{id}/social-regimes/all',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['all']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['legal-entities'](toValue(params2))
        ['social-regimes'].all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLegalEntitiesIdSocialRegimesAll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.spaces>['legal-entities']
        >['social-regimes']['all']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['legal-entities'](toValue(params2))
          ['social-regimes'].all.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLoansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
) {
  return ['spaces', '/spaces/{spaceId}/loans', toValue(params)] as const
}

export function getSpacesSpaceIdLoansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['loans']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdLoansQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .loans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLoans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdLoansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['loans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdLoansQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .loans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdLoansAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
) {
  return ['spaces', '/spaces/{spaceId}/loans/all', toValue(params)] as const
}

export function getSpacesSpaceIdLoansAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['loans']['all']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdLoansAllQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .loans.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdLoansAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdLoansAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['loans']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdLoansAllQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .loans.all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdPersonsIdCallForDocumentMutationKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/call-for-document', 'POST'] as const
}

export function getPostSpacesSpaceIdPersonsIdCallForDocumentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdPersonsIdCallForDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        ['call-for-document'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdPersonsIdCallForDocumentMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdPersonsIdCallForDocumentMutationKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/call-for-document', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdPersonsIdCallForDocumentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdPersonsIdCallForDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        ['call-for-document'].patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.spaces>['persons']
                >['call-for-document']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['call-for-document']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdPersonsIdCallForDocumentMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdPersonsIdEmployeesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/persons/{id}/employees',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdPersonsIdEmployeesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdPersonsIdEmployeesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .employees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdPersonsIdEmployees<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdPersonsIdEmployeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdPersonsIdEmployeesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .persons(toValue(params2))
          .employees.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdPersonsIdEmployeesMutationKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/employees', 'POST'] as const
}

export function getPostSpacesSpaceIdPersonsIdEmployeesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdPersonsIdEmployeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .employees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdPersonsIdEmployees<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdPersonsIdEmployeesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdPersonsIdEmployeesAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/persons/{id}/employees/all',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdPersonsIdEmployeesAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdPersonsIdEmployeesAllQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .employees.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdPersonsIdEmployeesAll<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdPersonsIdEmployeesAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdPersonsIdEmployeesAllQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .persons(toValue(params2))
          .employees.all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdPersonsIdExchangeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/persons/{id}/exchange',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdPersonsIdExchangeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdPersonsIdExchangeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .exchange.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdPersonsIdExchange<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdPersonsIdExchangeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdPersonsIdExchangeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .persons(toValue(params2))
          .exchange.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdPersonsIdFollowUpsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/persons/{id}/follow-ups',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdPersonsIdFollowUpsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdPersonsIdFollowUpsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        ['follow-ups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdPersonsIdFollowUps<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdPersonsIdFollowUpsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdPersonsIdFollowUpsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .persons(toValue(params2))
          ['follow-ups'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdPersonsIdGuestInSpaceMutationKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/guest-in-space', 'POST'] as const
}

export function getPostSpacesSpaceIdPersonsIdGuestInSpaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdPersonsIdGuestInSpaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        ['guest-in-space'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdPersonsIdGuestInSpace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdPersonsIdGuestInSpaceMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdPersonsIdGuestInSpaceMutationKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/guest-in-space', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdPersonsIdGuestInSpaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdPersonsIdGuestInSpaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        ['guest-in-space'].delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdPersonsIdGuestInSpaceMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdPersonsIdGuestInSpaceMutationKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/guest-in-space', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdPersonsIdGuestInSpaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdPersonsIdGuestInSpaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        ['guest-in-space'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesSpaceIdPersonsIdGuestInSpace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdPersonsIdGuestInSpaceMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdPersonsIdInvitationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/persons/{id}/invitation',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSpacesSpaceIdPersonsIdInvitationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdPersonsIdInvitationQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .invitation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdPersonsIdInvitation<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdPersonsIdInvitationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdPersonsIdInvitationQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .persons(toValue(params2))
          .invitation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdPersonsIdInvitationMutationKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/invitation', 'POST'] as const
}

export function getPostSpacesSpaceIdPersonsIdInvitationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdPersonsIdInvitationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .invitation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSpacesSpaceIdPersonsIdInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdPersonsIdInvitationMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSpacesSpaceIdPersonsIdInvitationMutationKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/invitation', 'DELETE'] as const
}

export function getDeleteSpacesSpaceIdPersonsIdInvitationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpacesSpaceIdPersonsIdInvitationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .invitation.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpacesSpaceIdPersonsIdInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpacesSpaceIdPersonsIdInvitationMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdPersonsIdInvitationMutationKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/invitation', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdPersonsIdInvitationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdPersonsIdInvitationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .invitation.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSpacesSpaceIdPersonsIdInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdPersonsIdInvitationMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSpacesSpaceIdPersonsIdInvitationInvitationIdSendMutationKey() {
  return [
    'spaces',
    '/spaces/{spaceId}/persons/{id}/invitation/{invitationId}/send',
    'POST',
  ] as const
}

export function getPostSpacesSpaceIdPersonsIdInvitationInvitationIdSendMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpacesSpaceIdPersonsIdInvitationInvitationIdSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .invitation(toValue(params3))
        .send.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpacesSpaceIdPersonsIdInvitationInvitationIdSendMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdPersonsMemberIdFoldersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>[0]
  >,
) {
  return [
    'spaces',
    '/spaces/{spaceId}/persons/{memberId}/folders/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getSpacesSpaceIdPersonsMemberIdFoldersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSpacesSpaceIdPersonsMemberIdFoldersIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .folders(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdPersonsMemberIdFoldersId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdPersonsMemberIdFoldersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSpacesSpaceIdPersonsMemberIdFoldersIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .persons(toValue(params2))
          .folders(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchSpacesSpaceIdPersonsMemberIdFoldersIdMutationKey() {
  return ['spaces', '/spaces/{spaceId}/persons/{memberId}/folders/{id}', 'PATCH'] as const
}

export function getPatchSpacesSpaceIdPersonsMemberIdFoldersIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSpacesSpaceIdPersonsMemberIdFoldersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .persons(toValue(params2))
        .folders(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.spaces>['persons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSpacesSpaceIdPersonsMemberIdFoldersIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSpacesSpaceIdProvidersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['providers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/providers', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdProvidersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['providers']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdProvidersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .providers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdProviders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdProvidersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .providers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdProvidersAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['providers']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/providers/all', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdProvidersAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['providers']['all']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdProvidersAllQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .providers.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdProvidersAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdProvidersAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['providers']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdProvidersAllQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .providers.all.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/search', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['search']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdSearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        .search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdSearchQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          .search.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdSocialRegimesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/social-regimes', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdSocialRegimesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdSocialRegimesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['social-regimes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdSocialRegimes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdSocialRegimesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdSocialRegimesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['social-regimes'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdSocialRegimesAllQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/social-regimes/all', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdSocialRegimesAllQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdSocialRegimesAllQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['social-regimes'].all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdSocialRegimesAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdSocialRegimesAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdSocialRegimesAllQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['social-regimes'].all.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpacesSpaceIdSpacesInvoicingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/spaces-invoicings', toValue(params), keyArgs] as const
}

export function getSpacesSpaceIdSpacesInvoicingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: Parameters<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>[0],
) {
  return {
    queryKey: computed(() => getSpacesSpaceIdSpacesInvoicingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .spaces(toValue(params))
        ['spaces-invoicings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSpacesSpaceIdSpacesInvoicings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.spaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpacesSpaceIdSpacesInvoicingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSpacesSpaceIdSpacesInvoicingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .spaces(toValue(params))
          ['spaces-invoicings'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
